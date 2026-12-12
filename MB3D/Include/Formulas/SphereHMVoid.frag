#donotrun
// SphereHMVoid
// M3Formulas/SphereHMVoid.m3f from github.com/thargor6/mb3d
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
//   Single         X scale               default 1
//   Single         Y scale               default 1
//   Single         H scale               default 0.35
//   3scalesangles  Scale                 default 1
//   Integer        OTrap channel (0..2)  default 1
//   Single         OTrap offset          default 0
//   Single         OTrap multiplier      default 1
//   Double         Cubify (max 1)        default 0
// Constants: double const0 = 0.01, double const1 = 1
// Calls MB3D map lookup (map_sphere). Tested with a stand in map.
// Reads memory at a computed index (turned into a select over 4 entries)
//
// Luca hack mar 2015:
// Works exactly as SphereHeightMap but it's only a very thin "surface",
// useful for some experiments like putting stuff inside ;)
// Use a LOW raystep, or the object will not be shown correctly.
//
// Jesse original comment:
// A spherical displacement map with color option on orbit trap (2nd color choice).
//
// You can choose a RGB channel of the Map (0=R,1=G,2=B) for the radial displacement and another channel for OTrap coloring.
// map_sphere_r(map_nr, x, y, z) reads channel R of MB3D map map_nr projected on a sphere around the origin (GetMapPixelSphereSpline)
// map_sphere_g(map_nr, x, y, z) reads channel G of MB3D map map_nr projected on a sphere around the origin (GetMapPixelSphereSpline)
// map_sphere_b(map_nr, x, y, z) reads channel B of MB3D map map_nr projected on a sphere around the origin (GetMapPixelSphereSpline)

#group SphereHMVoid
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
// X scale
uniform float X_scale; slider[-2,1,2]
// Y scale
uniform float Y_scale; slider[-2,1,2]
// H scale
uniform float H_scale; slider[-2,0.35,2]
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
// Cubify (max 1)
uniform float Cubify_max_1; slider[-2,0,2]
#group default

mat3 mb3d_spherehmvoid_m0;

void mb3d_spherehmvoid_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x - X_offset;
	float t2 = y - Y_offset;
	float t3 = z - Z_offset;
	float t4 = t1 * mb3d_spherehmvoid_m0[2][0] + t2 * mb3d_spherehmvoid_m0[2][1] + t3 * mb3d_spherehmvoid_m0[2][2];
	float t5 = (t1 * mb3d_spherehmvoid_m0[1][0] + t2 * mb3d_spherehmvoid_m0[1][1] + t3 * mb3d_spherehmvoid_m0[1][2]) * Y_scale;
	float t6 = (t1 * mb3d_spherehmvoid_m0[0][0] + t2 * mb3d_spherehmvoid_m0[0][1] + t3 * mb3d_spherehmvoid_m0[0][2]) * X_scale;
	float t7 = sqrt(t4 * t4 + t5 * t5 + t6 * t6) - 1.0;
	bool t8 = abs(t7) <= abs(H_scale) + it.Rold + 1.0;
	float t9 = abs(t6) <= abs(t5) ? abs(t5) : abs(t6);
	float t10 = ((t9 <= abs(t4) ? abs(t4) : t9) - 1.0) * Cubify_max_1 + (1.0 - Cubify_max_1) * t7;
	int t11 = Map_channel_0_2 & 3;
	float t12 = m3_map_sphere_r(Map_nr, t6, t5, t4);
	float t13 = m3_map_sphere_g(Map_nr, t6, t5, t4);
	float t14 = m3_map_sphere_b(Map_nr, t6, t5, t4);
	int t15 = OTrap_channel_0_2 & 3;
	it.Rout = t8 ? abs(t10 - ((t11 == 0 ? t12 : t11 == 1 ? t13 : t11 == 2 ? t14 : t10) - 0.5) * H_scale) - 0.01 : abs(t7);
	it.Dfree1 = t8 ? ((t15 == 0 ? t12 : t15 == 1 ? t13 : t15 == 2 ? t14 : t10) + OTrap_offset) * OTrap_multiplier : it.Dfree1;
}

void mb3d_spherehmvoid_prepare() {
	mb3d_spherehmvoid_m0 = m3_rot3(Rotation_A, Rotation_B, Rotation_C) * Scale;
}
