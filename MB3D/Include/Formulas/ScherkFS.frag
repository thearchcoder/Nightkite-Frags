#donotrun
// ScherkFS
// M3Formulas/ScherkFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         LogBase          default 0.6
//   2doubles       Scale            default 2
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   Double         X add            default 0
//   Double         Saddle strength  default 0.6
//   Integer        Apply scale+add  default 0
//   3singleangles  ScherkRot        default 0
// Constants: double const0 = 1.5
//
// Scherk's minimal surface (or at least, looks like it).
// Due to this odd shape, the normals are not well defined everywhere especially
// for high multiplier values, so keep them in a reasonable range,
// or you will be forced to use very low raysteps!
// I used this parametrization, don't know if it's really correct;
//
// With logq = log in a given base
// DE = z - strength* logq ( cos ( y ) / cos ( x ) )
//
// Luca GN 2012

#group ScherkFS
// LogBase
uniform float LogBase; slider[-2,0.6,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Saddle strength
uniform float Saddle_strength; slider[-2,0.6,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,0,10]
// ScherkRot X
uniform float ScherkRot_X; slider[-180,0,180]
// ScherkRot Y
uniform float ScherkRot_Y; slider[-180,0,180]
// ScherkRot Z
uniform float ScherkRot_Z; slider[-180,0,180]
#group default

mat3 mb3d_scherkfs_m0;

void mb3d_scherkfs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_scherkfs_m0[0][0] + t3 * mb3d_scherkfs_m0[0][1] + t4 * mb3d_scherkfs_m0[0][2];
	float t6 = t2 * mb3d_scherkfs_m0[1][0] + t3 * mb3d_scherkfs_m0[1][1] + t4 * mb3d_scherkfs_m0[1][2];
	float t7 = t2 * mb3d_scherkfs_m0[2][0] + t3 * mb3d_scherkfs_m0[2][1] + t4 * mb3d_scherkfs_m0[2][2];
	float t8 = LogBase * log2(abs(cos(t5) / cos(t6))) * Saddle_strength - t7;
	float t9 = abs(t7) <= abs(t6) ? abs(t6) : abs(t7);
	float t10 = (t9 <= abs(t5) ? abs(t5) : t9) - 1.5;
	float t11 = t8 <= t10 ? t10 : t8;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t11 / Scale : t11;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_scherkfs_prepare() {
	mb3d_scherkfs_m0 = m3_rot3(ScherkRot_X, ScherkRot_Y, ScherkRot_Z);
}
