#donotrun
// _MapTranslate
// M3Formulas/_MapTranslate.m3f from github.com/thargor6/mb3d
// Status: verified (4 stand in maps)
// Converted to single precision for Fragmentarium
// Uses a procedural image (m3_map_* in MB3D-Library.frag) instead of an actual image map.
// The MB3D formula uses an image map, so the shape is different from MB3D here.
//
// Map lookups use MB3D's own map functions. Tested with a stand in map, so only the code around them is verified.
// Options: VERSION=6, DEOPTION=-1
// Parameters
//   Integer  Map number  default 1
//   Single   X offset    default -0.5
//   Single   Y offset    default -0.5
//   Single   Z offset    default -0.5
//   Single   X scale     default 0.1
//   Single   Y scale     default 0.1
//   Single   Z scale     default 0.1
// Calls MB3D map lookup (map_sphere). Tested with a stand in map.
//
// Add a constant from a spherical projected Map to the vector components:
//
// Mvec = GetRGBfromSphereMap(@x, Map_nr)
// x = x + (Mvec[0] + X_offset) * X_scale
// y = y + (Mvec[1] + Y_offset) * Y_scale
// z = z + (Mvec[2] + Z_offset) * Z_scale
//
//
//
// On higher Map scale values you might have to decrease the 'Raystep multiplier' to not overstep.
// If you still get much noise, try to uncheck the 'Normals on DE' option in the Calculation tab.
//
// Because the map function is very slow, use this formula only in few iterations or just as a pretransform.
//
// The maps output range is 0 to 1 (black to white).
//
// The map must be in the 'Lightmap folder' specified by the 'Ini Dirs' button,
// named only by the map number and stored as png or jpeg image.
// map_sphere_r(map_nr, x, y, z) reads channel R of MB3D map map_nr projected on a sphere around the origin (GetMapPixelSphereSpline)
// map_sphere_g(map_nr, x, y, z) reads channel G of MB3D map map_nr projected on a sphere around the origin (GetMapPixelSphereSpline)
// map_sphere_b(map_nr, x, y, z) reads channel B of MB3D map map_nr projected on a sphere around the origin (GetMapPixelSphereSpline)

#group _MapTranslate
// Map number
uniform int Map_number; slider[0,1,10]
// X offset
uniform float X_offset; slider[-2,-0.5,2]
// Y offset
uniform float Y_offset; slider[-2,-0.5,2]
// Z offset
uniform float Z_offset; slider[-2,-0.5,2]
// X scale
uniform float X_scale; slider[-2,0.1,2]
// Y scale
uniform float Y_scale; slider[-2,0.1,2]
// Z scale
uniform float Z_scale; slider[-2,0.1,2]
#group default

void mb3d_maptranslate_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	x = x0 + (m3_map_sphere_r(Map_number, x0, y0, z) + X_offset) * X_scale;
	y = y0 + (m3_map_sphere_g(Map_number, x0, y0, z) + Y_offset) * Y_scale;
	z = z + (m3_map_sphere_b(Map_number, x0, y0, z) + Z_offset) * Z_scale;
}
