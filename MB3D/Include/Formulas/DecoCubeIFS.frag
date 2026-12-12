#donotrun
// DecoCubeIFS
// M3Formulas/DecoCubeIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Param 1            default 0.1
//   2doubles  Scale              default 2
//   2doubles  Z add              default 0
//   Double    Y add              default 0
//   Double    X add              default 0
//   Double    Param 2            default 0.15
//   Integer   Apply scale+add    default 1
//   Double    Surface closeness  default 0.02
// Constants: double const0 = 1
//
// A "blobby" surface made of six toruses.
// Decrease raystep/stepwidth/destop or use a bigger "Closeness" to fix DE, but closeness tends to take off details.
// Uncheck "Vary DEstop on FOV" to make the scene more uniform, also.
//
// --------------
//
// edit: DE fixed ( well not fully but works a lot better now )
//
// Luca GN 2012

#group DecoCubeIFS
// Param 1
uniform float Param_1; slider[-2,0.1,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Param 2
uniform float Param_2; slider[-2,0.15,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// Surface closeness
uniform float Surface_closeness; slider[-2,0.02,2]
#group default

void mb3d_decocubeifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * t2;
	float t6 = t3 * t3;
	float t7 = t5 + t6;
	float t8 = t7 - Param_1;
	float t9 = t4 * t4;
	float t10 = t9 - Param_2;
	float t11 = t5 + t9 - Param_1;
	float t12 = t6 - Param_2;
	float t13 = t9 + t6 - Param_1;
	float t14 = t5 - Param_2;
	float t15 = sqrt(sqrt((t8 * t8 + t10 * t10) * ((t11 * t11 + t12 * t12) * (t13 * t13 + t14 * t14)))) - Surface_closeness;
	float t16 = t15 <= 1.0 ? t15 : sqrt(t7 + t9);
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t16 / Scale : t16;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
