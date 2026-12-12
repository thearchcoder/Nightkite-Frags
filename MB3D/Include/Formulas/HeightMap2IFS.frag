#donotrun
// HeightMap2IFS
// M3Formulas/HeightMap2IFS.m3f from github.com/thargor6/mb3d
// Status: verified (4 stand in maps)
// Converted to single precision for Fragmentarium
// Uses a procedural image (m3_map_* in MB3D-Library.frag) instead of an actual image map.
// The MB3D formula uses an image map, so the shape is different from MB3D here.
//
// Map lookups use MB3D's own map functions. Tested with a stand in map, so only the code around them is verified.
// Options: VERSION=6, DEOPTION=20
// Parameters
//   Integer        Map nr                default 10
//   Single         X offset              default 0
//   Single         Y offset              default 0
//   Single         H offset              default -1
//   Single         X scale               default 1
//   Single         Y scale               default 1
//   Single         H scale               default 0.03
//   3singleangles  Rotation              default 0
//   Integer        Map channel (0..2)    default 0
//   Integer        OTrap channel (0..2)  default 1
//   Single         OTrap offset          default 0
//   Single         OTrap multiplier      default 1
//   Integer        NoPlane               default 0
// Constants: double const0 = 1, double const1 = 1e-20
// Calls MB3D map lookup (map_xy). Tested with a stand in map.
// Reads memory at a computed index (turned into a select over 2 entries)
// Reads memory at a computed index (turned into a select over 4 entries)
//
// Just like HeightMap but with a Riemann projection before.
// An "infinity bubble" appears in the center.
// The NoPlane mode does not work always, the result can be a bit weird.
// LucaGN 2012
//
// Original Jesse's comment;
//
// Use a map to generate a terrain out of the amplitude from the map color,
// use 'Map channel' to choose from r,g,b represented by the values 0,1 and 2.
//
// Use the orbit trap coloring mode to colorize the surface.
//
// Remember that a value of 1 for "Max. iterations" is enough to generate one dIFS object.
// map_xy_r(map_nr, u, v) reads channel R of MB3D map map_nr at u, v in 0..1, tiled (GetMapPixelDirectXYspline)
// map_xy_g(map_nr, u, v) reads channel G of MB3D map map_nr at u, v in 0..1, tiled (GetMapPixelDirectXYspline)
// map_xy_b(map_nr, u, v) reads channel B of MB3D map map_nr at u, v in 0..1, tiled (GetMapPixelDirectXYspline)

#group HeightMap2IFS
// Map nr
uniform int Map_nr; slider[0,10,20]
// X offset
uniform float X_offset; slider[-2,0,2]
// Y offset
uniform float Y_offset; slider[-2,0,2]
// H offset
uniform float H_offset; slider[-2,-1,2]
// X scale
uniform float X_scale; slider[-2,1,2]
// Y scale
uniform float Y_scale; slider[-2,1,2]
// H scale
uniform float H_scale; slider[-2,0.03,2]
// Rotation X
uniform float Rotation_X; slider[-180,0,180]
// Rotation Y
uniform float Rotation_Y; slider[-180,0,180]
// Rotation Z
uniform float Rotation_Z; slider[-180,0,180]
// Map channel (0..2)
uniform int Map_channel_0_2; slider[0,0,10]
// OTrap channel (0..2)
uniform int OTrap_channel_0_2; slider[0,1,10]
// OTrap offset
uniform float OTrap_offset; slider[-2,0,2]
// OTrap multiplier
uniform float OTrap_multiplier; slider[-2,1,2]
// NoPlane
uniform int NoPlane; slider[0,0,10]
#group default

mat3 mb3d_heightmap2ifs_m0;

void mb3d_heightmap2ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 1.0 / (x * x + y * y + z * z);
	float t2 = t1 > 1.0 ? t1 : (NoPlane & 1) == 0 ? 1.0 : 1.0e-20;
	float t3 = x * t2;
	float t4 = y * t2;
	float t5 = z * t2;
	float t6 = t3 * mb3d_heightmap2ifs_m0[2][0] + t4 * mb3d_heightmap2ifs_m0[2][1] + t5 * mb3d_heightmap2ifs_m0[2][2];
	float t7 = 0.5 * H_scale;
	bool t8 = abs(t6 + H_offset - t7) <= abs(H_scale) + it.Rold;
	int t9 = Map_channel_0_2 & 3;
	float t10 = (t3 * mb3d_heightmap2ifs_m0[0][0] + t4 * mb3d_heightmap2ifs_m0[0][1] + t5 * mb3d_heightmap2ifs_m0[0][2]) * X_scale - X_offset;
	float t11 = (t3 * mb3d_heightmap2ifs_m0[1][0] + t4 * mb3d_heightmap2ifs_m0[1][1] + t5 * mb3d_heightmap2ifs_m0[1][2]) * Y_scale - Y_offset;
	float t12 = m3_map_xy_r(Map_nr, t10, t11);
	float t13 = m3_map_xy_g(Map_nr, t10, t11);
	float t14 = m3_map_xy_b(Map_nr, t10, t11);
	int t15 = OTrap_channel_0_2 & 3;
	it.Rout = t8 ? ((t9 == 0 ? t12 : t9 == 1 ? t13 : t9 == 2 ? t14 : t6) * H_scale - H_offset - t6) / t2 : (t7 - H_offset - t6) / t2;
	it.Dfree1 = t8 ? ((t15 == 0 ? t12 : t15 == 1 ? t13 : t15 == 2 ? t14 : t6) + OTrap_offset) * OTrap_multiplier : it.Dfree1;
}

void mb3d_heightmap2ifs_prepare() {
	mb3d_heightmap2ifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
