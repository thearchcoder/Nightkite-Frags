#donotrun
// heartKluchIFS
// M3Formulas/heartKluchIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         OTrapOffset      default 0
//   2doubles       Scale            default 2
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   Double         X add            default 0
//   Integer        Apply scale+add  default 0
//   Double         OTrapOnIts       default 0.25
//   3singleangles  Rotate           default 0
// Constants: double const0 = 1.4, double const1 = 0.01, double const2 = 0.25, double const3 = -1.1, double const4 = -0.8, double const5 = 6.25, double const6 = 1.445
//
// Isosurface invented and shared by Alex Kluchikov (22 Aug 2003).
//
// p := abs(y+1.4);
// p = z*z + 0.25*x*x/(p*p*p*p+0.001);
// p = abs(y*1.1-0.8*sqrt(sqrt(p)));
// DE = (sqrt(6.25 *x*x + z*z + p*p ) - 1);

#group heartKluchIFS
// OTrapOffset
uniform float OTrapOffset; slider[-2,0,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,0,10]
// OTrapOnIts
uniform float OTrapOnIts; slider[-2,0.25,2]
// Rotate X
uniform float Rotate_X; slider[-180,0,180]
// Rotate Y
uniform float Rotate_Y; slider[-180,0,180]
// Rotate Z
uniform float Rotate_Z; slider[-180,0,180]
#group default

mat3 mb3d_heartkluchifs_m0;

void mb3d_heartkluchifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_heartkluchifs_m0[2][0] + t3 * mb3d_heartkluchifs_m0[2][1] + t4 * mb3d_heartkluchifs_m0[2][2];
	float t6 = t5 * t5;
	float t7 = t2 * mb3d_heartkluchifs_m0[1][0] + t3 * mb3d_heartkluchifs_m0[1][1] + t4 * mb3d_heartkluchifs_m0[1][2];
	float t8 = abs(t7 - 1.4);
	float t9 = t8 * t8;
	float t10 = t2 * mb3d_heartkluchifs_m0[0][0] + t3 * mb3d_heartkluchifs_m0[0][1] + t4 * mb3d_heartkluchifs_m0[0][2];
	float t11 = t10 * t10;
	float t12 = abs(-0.8 * sqrt(sqrt(0.25 * t6 / (t9 * t9 + 0.01) + t11)) - 1.1 * t7);
	float t13 = sqrt(t12 * t12 + t11 + 6.25 * t6) - 1.0;
	float t14 = sqrt(t11 + (t6 + t7 * t7)) - 1.445;
	float t15 = t13 < t14 ? t14 : t13;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t15 / Scale : t15;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = abs(OTrapOffset + float(it.ItResultI) * OTrapOnIts);
}

void mb3d_heartkluchifs_prepare() {
	mb3d_heartkluchifs_m0 = m3_rot3(Rotate_X, Rotate_Y, Rotate_Z);
}
