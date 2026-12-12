#donotrun
// HeightMapIFS
// M3Formulas/HeightMapIFS.m3f from github.com/thargor6/mb3d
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
//   Single         H offset              default 0
//   Single         X scale               default 0.2
//   Single         Y scale               default 0.2
//   Single         H scale               default -0.1
//   3singleangles  Rotation              default 0
//   Integer        Map channel (0..2)    default 0
//   Integer        OTrap channel (0..2)  default 1
//   Single         OTrap offset          default 0
//   Single         OTrap multiplier      default 1
// Calls MB3D map lookup (map_xy). Tested with a stand in map.
// Reads memory at a computed index (turned into a select over 4 entries)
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

#group HeightMapIFS
// Map nr
uniform int Map_nr; slider[0,10,20]
// X offset
uniform float X_offset; slider[-2,0,2]
// Y offset
uniform float Y_offset; slider[-2,0,2]
// H offset
uniform float H_offset; slider[-2,0,2]
// X scale
uniform float X_scale; slider[-2,0.2,2]
// Y scale
uniform float Y_scale; slider[-2,0.2,2]
// H scale
uniform float H_scale; slider[-2,-0.1,2]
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
#group default

mat3 mb3d_heightmapifs_m0;

void mb3d_heightmapifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x * mb3d_heightmapifs_m0[2][0] + y * mb3d_heightmapifs_m0[2][1] + z * mb3d_heightmapifs_m0[2][2];
	float t2 = 0.5 * H_scale;
	bool t3 = abs(t1 + H_offset - t2) <= abs(H_scale) + it.Rold;
	int t4 = Map_channel_0_2 & 3;
	float t5 = (x * mb3d_heightmapifs_m0[0][0] + y * mb3d_heightmapifs_m0[0][1] + z * mb3d_heightmapifs_m0[0][2]) * X_scale - X_offset;
	float t6 = (x * mb3d_heightmapifs_m0[1][0] + y * mb3d_heightmapifs_m0[1][1] + z * mb3d_heightmapifs_m0[1][2]) * Y_scale - Y_offset;
	float t7 = m3_map_xy_r(Map_nr, t5, t6);
	float t8 = m3_map_xy_g(Map_nr, t5, t6);
	float t9 = m3_map_xy_b(Map_nr, t5, t6);
	int t10 = OTrap_channel_0_2 & 3;
	it.Rout = t3 ? (t4 == 0 ? t7 : t4 == 1 ? t8 : t4 == 2 ? t9 : t1) * H_scale - H_offset - t1 : t2 - H_offset - t1;
	it.Dfree1 = t3 ? ((t10 == 0 ? t7 : t10 == 1 ? t8 : t10 == 2 ? t9 : t1) + OTrap_offset) * OTrap_multiplier : it.Dfree1;
}

void mb3d_heightmapifs_prepare() {
	mb3d_heightmapifs_m0 = m3_rot3(Rotation_X, Rotation_Y, Rotation_Z);
}
