// Works out the soft light in the Anjung Telang house: open sky, lamps, and sun
// bounced off other surfaces. A small path tracer, run once; the page only reads
// the result.   bake <folder> <samples>
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <fstream>
#include <string>
#include <thread>
#include <vector>
#include <atomic>
struct V { float x, y, z; };
static V operator+(V a, V b) { return {a.x + b.x, a.y + b.y, a.z + b.z}; }
static V operator-(V a, V b) { return {a.x - b.x, a.y - b.y, a.z - b.z}; }
static V operator*(V a, float k) { return {a.x * k, a.y * k, a.z * k}; }
static float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static V cross(V a, V b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
static V unit(V a) { return a * (1 / std::sqrt(std::max(1e-20f, dot(a, a)))); }
static float at(V a, int k) { return k == 0 ? a.x : k == 1 ? a.y : a.z; }
struct Tri { V a, e1, e2; float albedo, through; };
struct Node { V lo, hi; int left, count; };
static std::vector<Tri> tris;
static std::vector<Node> nodes;
struct Box { V lo{1e9f, 1e9f, 1e9f}, hi{-1e9f, -1e9f, -1e9f}; void add(V p) { lo = {std::min(lo.x, p.x), std::min(lo.y, p.y), std::min(lo.z, p.z)}; hi = {std::max(hi.x, p.x), std::max(hi.y, p.y), std::max(hi.z, p.z)}; } float area() const { V d = hi - lo; return d.x < 0 ? 0 : d.x * d.y + d.y * d.z + d.z * d.x; } };
static Box boundsOf(const Tri &t) { Box b; b.add(t.a); b.add(t.a + t.e1); b.add(t.a + t.e2); return b; }
static void build(int id, int from, int to) {
  Box all, mids;
  for (int i = from; i < to; i++) { Box b = boundsOf(tris[i]); all.add(b.lo); all.add(b.hi); mids.add((b.lo + b.hi) * .5f); }
  nodes[id].lo = all.lo; nodes[id].hi = all.hi;
  int n = to - from;
  if (n <= 4) { nodes[id].left = from; nodes[id].count = n; return; }
  float best = 1e30f; int axis = -1, cut = 0; const int B = 16;
  for (int k = 0; k < 3; k++) {
    float lo = at(mids.lo, k), hi = at(mids.hi, k); if (hi - lo < 1e-6f) continue;
    Box bin[B]; int count[B] = {};
    for (int i = from; i < to; i++) { Box b = boundsOf(tris[i]); int s = std::min(B - 1, int((at((b.lo + b.hi) * .5f, k) - lo) / (hi - lo) * B)); bin[s].add(b.lo); bin[s].add(b.hi); count[s]++; }
    for (int c = 1; c < B; c++) { Box l, r; int nl = 0, nr = 0; for (int s = 0; s < B; s++) if (count[s]) { Box &t = s < c ? l : r; t.add(bin[s].lo); t.add(bin[s].hi); (s < c ? nl : nr) += count[s]; } float cost = l.area() * nl + r.area() * nr; if (nl && nr && cost < best) { best = cost; axis = k; cut = c; } }
  }
  int mid;
  if (axis < 0) mid = (from + to) / 2;
  else { float lo = at(mids.lo, axis), hi = at(mids.hi, axis); mid = int(std::partition(tris.begin() + from, tris.begin() + to, [&](const Tri &t) { Box b = boundsOf(t); return std::min(B - 1, int((at((b.lo + b.hi) * .5f, axis) - lo) / (hi - lo) * B)) < cut; }) - tris.begin()); }
  int l = int(nodes.size()); nodes.push_back({}); nodes.push_back({}); nodes[id].left = l; nodes[id].count = 0;
  build(l, from, mid); build(l + 1, mid, to);
}
struct Dice { uint64_t s; float operator()() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return float((s >> 40) * (1.0 / 16777216.0)); } };
static int hit(V o, V d, float &tmax, Dice &roll, bool any) {
  V inv{1 / (std::fabs(d.x) < 1e-9f ? 1e-9f : d.x), 1 / (std::fabs(d.y) < 1e-9f ? 1e-9f : d.y), 1 / (std::fabs(d.z) < 1e-9f ? 1e-9f : d.z)};
  auto enter = [&](const Node &n) { float a = (n.lo.x - o.x) * inv.x, b = (n.hi.x - o.x) * inv.x, lo = std::min(a, b), hi = std::max(a, b); a = (n.lo.y - o.y) * inv.y; b = (n.hi.y - o.y) * inv.y; lo = std::max(lo, std::min(a, b)); hi = std::min(hi, std::max(a, b)); a = (n.lo.z - o.z) * inv.z; b = (n.hi.z - o.z) * inv.z; lo = std::max(lo, std::min(a, b)); hi = std::min(hi, std::max(a, b)); return hi >= std::max(lo, 0.f) && lo < tmax ? lo : 1e30f; };
  int stack[64], top = 0, found = -1; stack[top++] = 0;
  while (top) {
    const Node &n = nodes[stack[--top]];
    if (n.count) {
      for (int i = n.left; i < n.left + n.count; i++) {
        const Tri &t = tris[i]; V p = cross(d, t.e2); float det = dot(t.e1, p); if (std::fabs(det) < 1e-12f) continue; float k = 1 / det; V s = o - t.a; float u = dot(s, p) * k; if (u < 0 || u > 1) continue; V q = cross(s, t.e1); float v = dot(d, q) * k; if (v < 0 || u + v > 1) continue; float w = dot(t.e2, q) * k;
        if (w > 1e-4f && w < tmax && (t.through <= 0 || roll() > t.through)) { tmax = w; found = i; if (any) return i; }
      }
    } else { float a = enter(nodes[n.left]), b = enter(nodes[n.left + 1]); int l = n.left; if (a < b) { if (b < 1e29f) stack[top++] = l + 1; if (a < 1e29f) stack[top++] = l; } else { if (a < 1e29f) stack[top++] = l; if (b < 1e29f) stack[top++] = l + 1; } }
  }
  return found;
}
int main(int argc, char **argv) {
  std::string dir = argv[1]; int samples = argc > 2 ? atoi(argv[2]) : 128;
  std::ifstream scene(dir + "/scene.txt"); int nt, ns, flat, nl, nsun; scene >> nt >> ns >> flat >> nl;
  std::vector<V> lamps(nl); for (auto &l : lamps) scene >> l.x >> l.y >> l.z;
  scene >> nsun; std::vector<V> suns(nsun); std::vector<float> weight(nsun); for (int i = 0; i < nsun; i++) scene >> suns[i].x >> suns[i].y >> suns[i].z >> weight[i];
  auto read = [&](const char *name, size_t count) { std::vector<float> v(count); std::ifstream f(dir + "/" + name, std::ios::binary); f.read((char *)v.data(), count * 4); return v; };
  auto raw = read("tris.f32", size_t(nt) * 11), spots = read("spots.f32", size_t(ns) * 6);
  for (int i = 0; i < nt; i++) { float *r = &raw[i * 11]; V a{r[0], r[1], r[2]}, b{r[3], r[4], r[5]}, c{r[6], r[7], r[8]}; if (dot(cross(b - a, c - a), cross(b - a, c - a)) > 1e-16f) tris.push_back({a, b - a, c - a, r[9], r[10]}); }
  nodes.reserve(tris.size() * 2); nodes.push_back({}); build(0, 0, int(tris.size()));
  std::vector<float> out(size_t(ns) * 4); std::atomic<int> next{0};
  auto work = [&] {
    for (int from; (from = next.fetch_add(256)) < ns;)
      for (int id = from; id < std::min(ns, from + 256); id++) {
        float *s = &spots[size_t(id) * 6]; V p0{s[0], s[1], s[2]}, n0 = unit({s[3], s[4], s[5]}); Dice roll{uint64_t(id) * 0x9E3779B97F4A7C15ull + 88172645463325252ull}; for (int i = 0; i < 4; i++) roll();
        double sky = 0, lamp = 0, sun = 0; int inside = 0; float jx = roll(), jy = roll();
        for (int k = 0; k < samples; k++) {
          V p = p0, n = n0; float carry = 1;
          for (int depth = 0; depth < 4; depth++) {
            { int i = std::min(nl - 1, int(roll() * nl)); V a = lamps[i] + V{(roll() - .5f) * .09f, (roll() - .5f) * .09f, (roll() - .5f) * .09f}; V d = a - p; float len2 = dot(d, d), len = std::sqrt(len2); d = d * (1 / len); float c = dot(d, n); if (c > 0) { float t = len - .07f; if (t < 0.02f || hit(p, d, t, roll, true) < 0) lamp += carry * std::min(depth ? 2.5f : 14.f, c / std::max(len2, .02f)) * nl; } }
            if (depth) { float r = roll(); int i = 0; while (i < nsun - 1 && r > weight[i]) r -= weight[i++]; float c = dot(suns[i], n); if (c > 0) { float t = 1e9f; if (hit(p, suns[i], t, roll, true) < 0) sun += carry * c; } }
            float u = depth ? roll() : std::fmod((k + jx) / samples, 1.f), v = depth ? roll() : std::fmod(k * .61803399f + jy, 1.f);
            float r = std::sqrt(u), a = v * 6.2831853f; V t = unit(std::fabs(n.y) < .9f ? cross(n, {0, 1, 0}) : cross(n, {1, 0, 0})), b = cross(n, t); V d = unit(t * (r * std::cos(a)) + b * (r * std::sin(a)) + n * std::sqrt(std::max(0.f, 1 - u)));
            float far = 1e9f; int h = hit(p, d, far, roll, false);
            if (h < 0) { sky += carry * (d.y > 0 ? .75f + .35f * d.y : .25f); break; }
            V g = unit(cross(tris[h].e1, tris[h].e2)); if (depth == 0 && far < .012f) inside++; if (dot(g, d) > 0) g = g * -1;
            carry *= tris[h].albedo; if (carry < .004f) break; p = p + d * far + g * .002f; n = g;
          }
        }
        float *o = &out[size_t(id) * 4]; o[0] = float(sky / samples); o[1] = float(lamp / samples); o[2] = float(sun / samples); o[3] = float(inside) / samples;
      }
  };
  std::vector<std::thread> crew; for (unsigned i = 0; i < std::max(1u, std::thread::hardware_concurrency()); i++) crew.emplace_back(work); for (auto &t : crew) t.join();
  std::ofstream(dir + "/light.f32", std::ios::binary).write((char *)out.data(), out.size() * 4);
}
