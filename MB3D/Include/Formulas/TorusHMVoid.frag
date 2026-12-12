#donotrun
// TorusHMVoid
// M3Formulas/TorusHMVoid.m3f from github.com/thargor6/mb3d
// Status: verified (4 stand in maps)
// Converted to single precision for Fragmentarium
// Uses a procedural image (m3_map_* in MB3D-Library.frag) instead of an actual image map.
// The MB3D formula uses an image map, so the shape is different from MB3D here.
//
// Map lookups use MB3D's own map functions. Tested with a stand in map, so only the code around them is verified.
// Options: VERSION=6, DEOPTION=20
// Parameters
//   Integer        Map nr                default 10
//   Integer        Map channel (0..2)    default 0
//   Single         X offset              default 0
//   Single         Y offset              default 0
//   Single         Z offset              default 0
//   Single         Radius                default 0.8
//   Single         Radius2               default 0.3
//   Single         Map height            default 0.05
//   3scalesangles  Scale                 default 1
//   Integer        OTrap channel (0..2)  default 1
//   Single         OTrap offset          default 0
//   Single         OTrap multiplier      default 1
// Constants: double const0 = 0.15915494309189535, double const1 = 0.05
// Builds a double from two 32 bit words (combine(lo, hi) gives the exact bits)
// Calls MB3D map lookup (map_xy). Tested with a stand in map.
// Reads memory at a computed index (turned into a select over 4 entries)
// Pops an empty x87 stack. Harmless on the CPU.
// Reads an empty x87 register. The CPU gives NaN there.
// Writes an empty x87 register
//
// Luca hack mar 2015:
// Works exactly as CylinderHeightMap, but wraps around a torus and for
// some values of radiuses it's also empty inside!
//
// Jesse original comment:
// A displacement map on a cylinder with color option on orbit trap (2nd color choice).
//
// You can choose a RGB channel of the Map (0=R,1=G,2=B) for the displacement and another channel for OTrap coloring.
// f32(x) = double(float(x))
// lo32(d) / hi32(d) = low / high 32 bits of the IEEE double d (int(unpackDouble2x32(d).x / .y))
// bits32(x) = IEEE single bits of x, fbits(i) = single with bits i
// combine(lo, hi) = double with IEEE bits hi:lo (packDouble2x32(uvec2(lo, hi)))
// map_xy_r(map_nr, u, v) reads channel R of MB3D map map_nr at u, v in 0..1, tiled (GetMapPixelDirectXYspline)
// map_xy_g(map_nr, u, v) reads channel G of MB3D map map_nr at u, v in 0..1, tiled (GetMapPixelDirectXYspline)
// map_xy_b(map_nr, u, v) reads channel B of MB3D map map_nr at u, v in 0..1, tiled (GetMapPixelDirectXYspline)

#group TorusHMVoid
// Map nr
uniform int Map_nr; slider[0,10,20]
// Map channel (0..2)
uniform int Map_channel_0_2; slider[0,0,10]
// X offset
uniform float X_offset; slider[-2,0,2]
// Y offset
uniform float Y_offset; slider[-2,0,2]
// Z offset
uniform float Z_offset; slider[-2,0,2]
// Radius
uniform float Radius; slider[-2,0.8,2]
// Radius2
uniform float Radius2; slider[-2,0.3,2]
// Map height
uniform float Map_height; slider[-2,0.05,2]
// Scale
uniform float Scale; slider[-2,1,2]
// Rotation A
uniform float Rotation_A; slider[-180,0,180]
// Rotation B
uniform float Rotation_B; slider[-180,0,180]
// Rotation C
uniform float Rotation_C; slider[-180,0,180]
// OTrap channel (0..2)
uniform int OTrap_channel_0_2; slider[0,1,10]
// OTrap offset
uniform float OTrap_offset; slider[-2,0,2]
// OTrap multiplier
uniform float OTrap_multiplier; slider[-2,1,2]
#group default

mat3 mb3d_torushmvoid_m0;

const float mb3d_torushmvoid_INV_TWO_PI = 0.15915494309189535;

void mb3d_torushmvoid_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x - X_offset;
	float t2 = y - Y_offset;
	float t3 = z - Z_offset;
	float t4 = t1 * mb3d_torushmvoid_m0[0][0] + t2 * mb3d_torushmvoid_m0[0][1] + t3 * mb3d_torushmvoid_m0[0][2];
	float t5 = t1 * mb3d_torushmvoid_m0[1][0] + t2 * mb3d_torushmvoid_m0[1][1] + t3 * mb3d_torushmvoid_m0[1][2];
	float t6 = sqrt(t4 * t4 + t5 * t5) - Radius;
	float t7 = t1 * mb3d_torushmvoid_m0[2][0] + t2 * mb3d_torushmvoid_m0[2][1] + t3 * mb3d_torushmvoid_m0[2][2];
	float t8 = sqrt(t6 * t6 + t7 * t7) - Radius2;
	bool t9 = abs(t8) <= abs(Map_height) + 0.05 + 0.05;
	int t10 = Map_channel_0_2 & 3;
	float t11 = mb3d_torushmvoid_INV_TWO_PI * atan(t4, t5);
	float t12 = mb3d_torushmvoid_INV_TWO_PI * atan(t6, t7);
	float t13 = m3_map_xy_r(Map_nr, t11, t12);
	float t14 = m3_map_xy_g(Map_nr, t11, t12);
	float t15 = m3_map_xy_b(Map_nr, t11, t12);
	float t16 = m3_combine(m3_bits32(m3_f32(t8)), m3_hi32(t7));
	int t17 = OTrap_channel_0_2 & 3;
	it.Rout = t9 ? abs(m3_f32(t8) - ((t10 == 0 ? t13 : t10 == 1 ? t14 : t10 == 2 ? t15 : t16) - 0.5) * Map_height) - 0.05 : abs(t8);
	it.Dfree1 = t9 ? ((t17 == 0 ? t13 : t17 == 1 ? t14 : t17 == 2 ? t15 : t16) + OTrap_offset) * OTrap_multiplier : it.Dfree1;
}

void mb3d_torushmvoid_prepare() {
	mb3d_torushmvoid_m0 = m3_rot3(Rotation_A, Rotation_B, Rotation_C) * Scale;
}
