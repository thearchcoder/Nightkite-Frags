#donotrun
// Seashell
// M3Formulas/Seashell.m3f from github.com/thargor6/mb3d
// Status: verified (3 runs skipped because a sin/cos argument went past 2^50, where the x87 uses its own 66 bit pi and stops reducing past 2^63)
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         OTrapOffset      default 0
//   2doubles       Scale            default 2
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   2doubles       X add            default 0
//   Integer        Apply scale+add  default 0
//   Double         OTrapOnIts       default 0.25
//   3singleangles  Rotate           default 0
//   Double         Skew             default 12
//   Double         Dist             default 0.7
//   Double         Thick            default 0.15
//   Double         SinZPower        default 0.35
//   Double         ZPower           default 1
// Constants: double const0 = 0.5
// Builds a double from two 32 bit words (combine(lo, hi) gives the exact bits)
//
// dIFS shape that should look like a seashell.
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a
// lo32(d) / hi32(d) = low / high 32 bits of the IEEE double d (int(unpackDouble2x32(d).x / .y))
// combine(lo, hi) = double with IEEE bits hi:lo (packDouble2x32(uvec2(lo, hi)))

#group Seashell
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
// Rotate X
uniform float Rotate_X; slider[-180,0,180]
// Rotate Y
uniform float Rotate_Y; slider[-180,0,180]
// Rotate Z
uniform float Rotate_Z; slider[-180,0,180]
// Skew
uniform float Skew; slider[-24,12,24]
// Dist
uniform float Dist; slider[-2,0.7,2]
// Thick
uniform float Thick; slider[-2,0.15,2]
// SinZPower
uniform float SinZPower; slider[-2,0.35,2]
// ZPower
uniform float ZPower; slider[-2,1,2]
#group default

mat3 mb3d_seashell_m0;

void mb3d_seashell_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = m3_hi32(X_add) == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_seashell_m0[0][0] + t3 * mb3d_seashell_m0[0][1] + t4 * mb3d_seashell_m0[0][2];
	float t6 = t2 * mb3d_seashell_m0[2][0] + t3 * mb3d_seashell_m0[2][1] + t4 * mb3d_seashell_m0[2][2];
	float t7 = ZPower * log2(abs(t6 - 1.0));
	float t8 = ((exp2(m3_mod_trunc(t7, 1.0)) - 1.0) + 1.0) * exp2(trunc(t7));
	float t9 = SinZPower * log2(abs(t8));
	float t10 = ((exp2(m3_mod_trunc(t9, 1.0)) - 1.0) + 1.0) * exp2(trunc(t9)) * Skew;
	float t11 = sin(t10);
	float t12 = t2 * mb3d_seashell_m0[1][0] + t3 * mb3d_seashell_m0[1][1] + t4 * mb3d_seashell_m0[1][2];
	float t13 = cos(t10);
	float t14 = t5 * t11 - t12 * t13;
	float t15 = t5 * t13 + t12 * t11 + -t8 * Dist;
	float t16 = sqrt(t14 * t14 + t15 * t15);
	float t17 = (abs(Skew) <= 1.0 ? t16 : t16 / sqrt(abs(Skew))) + -t8 * Thick;
	float t18 = abs(t6 - 0.5) - 0.5;
	float t19 = t17 <= t18 ? t18 : t17;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t19 / Scale : t19;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = abs(OTrapOffset + float(it.ItResultI) * m3_combine(Apply_scale_add, m3_lo32(X_add)));
}

void mb3d_seashell_prepare() {
	mb3d_seashell_m0 = m3_rot3(Rotate_X, Rotate_Y, Rotate_Z);
}
