#donotrun
// schwartzIFS
// M3Formulas/schwartzIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         Distance         default 0.25
//   2doubles       Scale            default 2
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   Double         X add            default 0
//   Double         Cos mul          default 5
//   Integer        Apply scale+add  default 1
//   3singleangles  Rotate           default 0
// Constants: double const0 = 0.5
//
// Derived from the examples of K3DSurf, "BlobySchwartz" surface.
// Can generate a variety of blobby shapes. Increase the multiplier
// will add complexity to the shape...
// Please note that this formula is enough slow due to cos() functions.
//
// DE = -(x*x + y*y + z*z) - D + (cos(m*x) + cos(m*y) + cos(m*z))
//
// Luca GN 2012

#group schwartzIFS
// Distance
uniform float Distance; slider[-2,0.25,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Cos mul
uniform float Cos_mul; slider[-10,5,10]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// Rotate X
uniform float Rotate_X; slider[-180,0,180]
// Rotate Y
uniform float Rotate_Y; slider[-180,0,180]
// Rotate Z
uniform float Rotate_Z; slider[-180,0,180]
#group default

mat3 mb3d_schwartzifs_m0;

void mb3d_schwartzifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_schwartzifs_m0[2][0] + t3 * mb3d_schwartzifs_m0[2][1] + t4 * mb3d_schwartzifs_m0[2][2];
	float t6 = cos(t5 * Cos_mul);
	bool t7 = t6 >= 0.0;
	float t8 = t2 * mb3d_schwartzifs_m0[1][0] + t3 * mb3d_schwartzifs_m0[1][1] + t4 * mb3d_schwartzifs_m0[1][2];
	float t9 = cos(t8 * Cos_mul);
	bool t10 = t9 >= 0.0;
	float t11 = t2 * mb3d_schwartzifs_m0[0][0] + t3 * mb3d_schwartzifs_m0[0][1] + t4 * mb3d_schwartzifs_m0[0][2];
	float t12 = cos(t11 * Cos_mul);
	bool t13 = t12 >= 0.0;
	float t14 = t11 * t11 + t8 * t8 + t5 * t5 + abs(Distance);
	float t15 = t13 ? t14 : t14 - t12;
	float t16 = t10 ? t15 : t15 - t9;
	float t17 = t13 ? t12 : 0.0;
	float t18 = t10 ? t9 + t17 : t17;
	float t19 = abs(Cos_mul) - 1.0;
	float t20 = (sqrt(t7 ? t16 : t16 - t6) - sqrt(t7 ? t6 + t18 : t18)) / sqrt(0.5 * (t19 + abs(t19) + 1.0));
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t20 / Scale : t20;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_schwartzifs_prepare() {
	mb3d_schwartzifs_m0 = m3_rot3(Rotate_X, Rotate_Y, Rotate_Z);
}
