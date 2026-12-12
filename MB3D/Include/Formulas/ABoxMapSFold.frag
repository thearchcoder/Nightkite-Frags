#donotrun
// ABoxMapSFold
// M3Formulas/ABoxMapSFold.m3f from github.com/thargor6/mb3d
// Status: verified (4 stand in maps)
// Converted to single precision for Fragmentarium
// Uses a procedural image (m3_map_* in MB3D-Library.frag) instead of an actual image map.
// The MB3D formula uses an image map, so the shape is different from MB3D here.
//
// Map lookups use MB3D's own map functions. Tested with a stand in map, so only the code around them is verified.
// Options: VERSION=6, DESCALE=0.2, DEOPTION=11, RSTOP=1024, SIPOWER=2
// Parameters
//   Double    Scale       default 2
//   Boxscale  Min R       default 0.5
//   Double    Fold        default 1
//   Integer   Map number  default 1
//   Single    Map offset  default -0.5
//   Single    Map scale   default 0.02
// Calls MB3D map lookup (map_sphere). Tested with a stand in map.
//
// Description:
//
// A modified "Amazing Box" by an idea of Aexion,
// the radius for the sphere folding is modified by a 2d pixelmap,
// creating surface pattern on spherefold areas:
//
// x = abs(x+Fold) - abs(x-Fold) - x
// y = abs(y+Fold) - abs(y-Fold) - y
// z = abs(z+Fold) - abs(z-Fold) - z
// Mvec = (GetRGBfromSphereMap(@x, Map_nr) + Map_offset) * Map_scale
// rr = Sqr(x + Mvec[0]) + Sqr(y + Mvec[1]) + Sqr(z + Mvec[2])
// if rr < sqr(Min_R) then m = Scale/sqr(Min_R) else
// if rr < 1 then m = Scale/rr else m = Scale
// x = x * m + Cx
// y = y * m + Cy
// z = z * m + Cz
//
//
// On higher Map scale values you might have to decrease the 'Raystep multiplier' to not overstep.
// If you still get much noise in combination with other formulas, try to uncheck 'Normals on DE'.
//
// Because the map function is very slow,
// use this formula only on one or a few iterations and do the rest with the normal ABox formula.
//
// The maps output range is 0 to 1 (black to white).
//
// The map must be in the 'Lightmap folder' specified by the 'Ini Dirs' button,
// named only by the map number and stored as png or jpeg image.
// map_sphere_r(map_nr, x, y, z) reads channel R of MB3D map map_nr projected on a sphere around the origin (GetMapPixelSphereSpline)
// map_sphere_g(map_nr, x, y, z) reads channel G of MB3D map map_nr projected on a sphere around the origin (GetMapPixelSphereSpline)
// map_sphere_b(map_nr, x, y, z) reads channel B of MB3D map map_nr projected on a sphere around the origin (GetMapPixelSphereSpline)

#group ABoxMapSFold
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0.5,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Map number
uniform int Map_number; slider[0,1,10]
// Map offset
uniform float Map_offset; slider[-2,-0.5,2]
// Map scale
uniform float Map_scale; slider[-2,0.02,2]
#group default

float mb3d_aboxmapsfold_p_Scale_div_sqr_Min_R;
float mb3d_aboxmapsfold_p_sqr_Min_R;

void mb3d_aboxmapsfold_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = abs(x + Fold) - (abs(x - Fold) + x);
	float t2 = abs(y + Fold) - (abs(y - Fold) + y);
	float t3 = abs(z + Fold) - (abs(z - Fold) + z);
	float t4 = (m3_map_sphere_r(Map_number, t1, t2, t3) + Map_offset) * Map_scale + t1;
	float t5 = (m3_map_sphere_g(Map_number, t1, t2, t3) + Map_offset) * Map_scale + t2;
	float t6 = (m3_map_sphere_b(Map_number, t1, t2, t3) + Map_offset) * Map_scale + t3;
	float t7 = t4 * t4 + t5 * t5 + t6 * t6;
	float t8 = mb3d_aboxmapsfold_p_sqr_Min_R <= t7 ? (t7 <= 1.0 ? Scale / t7 : Scale) : mb3d_aboxmapsfold_p_Scale_div_sqr_Min_R;
	x = t1 * t8 + it.J1;
	y = t2 * t8 + it.J2;
	z = t3 * t8 + it.J3;
	w = w * t8;
}

void mb3d_aboxmapsfold_prepare() {
	mb3d_aboxmapsfold_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_aboxmapsfold_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
}
