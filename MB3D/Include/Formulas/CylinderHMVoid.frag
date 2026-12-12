#donotrun
// CylinderHMVoid
// M3Formulas/CylinderHMVoid.m3f from github.com/thargor6/mb3d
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
//   Single         Length                default 1
//   Single         Radius                default 1
//   Single         Map height            default 0.35
//   3scalesangles  Scale                 default 1
//   Integer        OTrap channel (0..2)  default 1
//   Single         OTrap offset          default 0
//   Single         OTrap multiplier      default 1
//   Single         Cone                  default 0
// Constants: double const0 = 0.15915494309189535, double const1 = 0.01
// Builds a double from two 32 bit words (combine(lo, hi) gives the exact bits)
// Calls MB3D map lookup (map_xy). Tested with a stand in map.
// Reads memory at a computed index (turned into a select over 4 entries)
//
// Luca hack mar 2015:
// Works exactly as CylinderHeightMap but it's only a very thin "surface",
// useful for some experiments like putting stuff inside ;)
// Use a LOW raystep, or the object will not be shown correctly.
//
// Jesse original comment:
// A displacement map on a cylinder with color option on orbit trap (2nd color choice).
//
// You can choose a RGB channel of the Map (0=R,1=G,2=B) for the displacement and another channel for OTrap coloring.
// f32(x) = double(float(x))
// bits32(x) = IEEE single bits of x, fbits(i) = single with bits i
// combine(lo, hi) = double with IEEE bits hi:lo (packDouble2x32(uvec2(lo, hi)))
// map_xy_r(map_nr, u, v) reads channel R of MB3D map map_nr at u, v in 0..1, tiled (GetMapPixelDirectXYspline)
// map_xy_g(map_nr, u, v) reads channel G of MB3D map map_nr at u, v in 0..1, tiled (GetMapPixelDirectXYspline)
// map_xy_b(map_nr, u, v) reads channel B of MB3D map map_nr at u, v in 0..1, tiled (GetMapPixelDirectXYspline)

#group CylinderHMVoid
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
// Length
uniform float Length; slider[-2,1,2]
// Radius
uniform float Radius; slider[-2,1,2]
// Map height
uniform float Map_height; slider[-2,0.35,2]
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
// Cone
uniform float Cone; slider[-2,0,2]
#group default

mat3 mb3d_cylinderhmvoid_m0;

const float mb3d_cylinderhmvoid_INV_TWO_PI = 0.15915494309189535;

void mb3d_cylinderhmvoid_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x - X_offset;
	float t2 = y - Y_offset;
	float t3 = z - Z_offset;
	float t4 = t1 * mb3d_cylinderhmvoid_m0[1][0] + t2 * mb3d_cylinderhmvoid_m0[1][1] + t3 * mb3d_cylinderhmvoid_m0[1][2];
	float t5 = t1 * mb3d_cylinderhmvoid_m0[0][0] + t2 * mb3d_cylinderhmvoid_m0[0][1] + t3 * mb3d_cylinderhmvoid_m0[0][2];
	float t6 = t1 * mb3d_cylinderhmvoid_m0[2][0] + t2 * mb3d_cylinderhmvoid_m0[2][1] + t3 * mb3d_cylinderhmvoid_m0[2][2];
	float t7 = sqrt(t4 * t4 + t5 * t5) + t6 * Cone;
	float t8 = t7 - Radius;
	float t9 = abs(t6) - Length;
	float t10 = t8 <= t9 ? t9 : t8;
	bool t11 = abs(t10) <= abs(Map_height);
	int t12 = Map_channel_0_2 & 3;
	float t13 = mb3d_cylinderhmvoid_INV_TWO_PI * atan(t5, t4);
	float t14 = mb3d_cylinderhmvoid_INV_TWO_PI * t6 / Radius;
	float t15 = m3_map_xy_r(Map_nr, t13, t14);
	float t16 = m3_map_xy_g(Map_nr, t13, t14);
	float t17 = m3_map_xy_b(Map_nr, t13, t14);
	float t18 = m3_combine(m3_bits32(m3_f32(t10)), m3_bits32(m3_f32(t7)));
	float t19 = abs(m3_f32(t10) - ((t12 == 0 ? t15 : t12 == 1 ? t16 : t12 == 2 ? t17 : t18) - 0.5) * Map_height * m3_f32(t7)) - 0.01;
	int t20 = OTrap_channel_0_2 & 3;
	it.Rout = t11 ? t19 : abs(t10);
	it.Dfree1 = t11 ? ((t20 == 0 ? t15 : t20 == 1 ? t16 : t20 == 2 ? t17 : t18) + OTrap_offset) * OTrap_multiplier : it.Dfree1;
}

void mb3d_cylinderhmvoid_prepare() {
	mb3d_cylinderhmvoid_m0 = m3_rot3(Rotation_A, Rotation_B, Rotation_C) * Scale;
}
