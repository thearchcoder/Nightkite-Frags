#donotrun
// logspIFS
// M3Formulas/logspIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         Tightness              default 0.66666666
//   2doubles       Scale                  default 2
//   2doubles       Zadd                   default 0
//   Double         Yadd                   default 0
//   Double         Xadd (MobTweak)        default 0
//   Double         Radius (- for Mobius)  default 0.25
//   Integer        Apply scale+add        default 0
//   Integer        N spirals              default 1
//   Double         z-Mul                  default 0.3
//   Integer        Style (0 to 3)         default 0
//   3singleangles  LSpRot                 default 0
//   Singleangle    MobRho                 default 0
// Constants: double const0 = -0.159154943, double const1 = 0.05
//
// Logarithmic spiral. Probably the most elegant of all.
// Enable pre-mobius to apply a mobius transform on x-y plane
// before calculating the spiral; this shows an Escher double-poled spiral.
// Variations use different funtions of r (not only log).
//
// DE version;
// r0 = sqrt(x*x + y*y)
// theta = atan2(y,x)/twopi
// r= ln(r0)-theta
// // variations; try 1/r0, -sqr(ln(r0)), recip(ln(r0))
// r = roundint(r)
//
// Luca GN 2013
// roundEven(x) rounds to nearest, ties to even (x87 default)
// signbit(x) true if the sign bit is set (also for -0.0)

#group logspIFS
// Tightness
uniform float Tightness; slider[-2,0.66666666,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Zadd
uniform float Zadd; slider[-2,0,2]
// Yadd
uniform float Yadd; slider[-2,0,2]
// Xadd (MobTweak)
uniform float Xadd_MobTweak; slider[-2,0,2]
// Radius (- for Mobius)
uniform float Radius_for_Mobius; slider[-2,0.25,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,0,10]
// N spirals
uniform int N_spirals; slider[0,1,10]
// z-Mul
uniform float z_Mul; slider[-2,0.3,2]
// Style (0 to 3)
uniform int Style_0_to_3; slider[0,0,10]
// LSpRot X
uniform float LSpRot_X; slider[-180,0,180]
// LSpRot Y
uniform float LSpRot_Y; slider[-180,0,180]
// LSpRot Z
uniform float LSpRot_Z; slider[-180,0,180]
// MobRho
uniform float MobRho; slider[-180,0,180]
#group default

mat3 mb3d_logspifs_m0;
float mb3d_logspifs_p_sin_MobRho;
float mb3d_logspifs_p_cos_MobRho;

void mb3d_logspifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + Xadd_MobTweak;
	float t3 = y * Scale + Yadd;
	float t4 = z * Scale + Zadd;
	bool t5 = Style_0_to_3 == 1;
	bool t6 = Style_0_to_3 == 2;
	bool t7 = !m3_signbit(Radius_for_Mobius);
	float t8 = t2 * mb3d_logspifs_m0[0][0] + t3 * mb3d_logspifs_m0[0][1] + t4 * mb3d_logspifs_m0[0][2];
	float t9 = t8 + 1.0;
	float t10 = t2 * mb3d_logspifs_m0[1][0] + t3 * mb3d_logspifs_m0[1][1] + t4 * mb3d_logspifs_m0[1][2];
	float t11 = t10 * t10;
	float t12 = 1.0 / (t9 * t9 + t11);
	float t13 = t12 * (-t10 - t10);
	float t14 = t12 * (t8 * t8 + t11 - 1.0) + Xadd_MobTweak;
	float t15 = t7 ? t8 : t13 * mb3d_logspifs_p_cos_MobRho + t14 * mb3d_logspifs_p_sin_MobRho;
	float t16 = t7 ? t10 : t13 * mb3d_logspifs_p_sin_MobRho - t14 * mb3d_logspifs_p_cos_MobRho;
	float t17 = sqrt(t15 * t15 + t16 * t16);
	float t18 = Tightness * log2(t17);
	float t19 = abs(t18) + 0.05;
	float t20 = t5 ? Tightness / t17 : t6 ? -(t18 * t18) : 1.0 / (!m3_signbit(t18) ? t19 : -t19);
	float t21 = (t5 || t6 || (!t5 && !t6 && Style_0_to_3 == 3) ? t20 : t18) - 0.159154943 * atan(t15, t16) * float(N_spirals);
	float t22 = t2 * mb3d_logspifs_m0[2][0] + t3 * mb3d_logspifs_m0[2][1] + t4 * mb3d_logspifs_m0[2][2];
	float t23 = sqrt(abs(roundEven(t21) - t21) * z_Mul + t22 * t22) - abs(Radius_for_Mobius);
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t23 / Scale : t23;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_logspifs_prepare() {
	mb3d_logspifs_m0 = m3_rot3(LSpRot_X, LSpRot_Y, LSpRot_Z);
	mb3d_logspifs_p_sin_MobRho = sin(radians(MobRho));
	mb3d_logspifs_p_cos_MobRho = cos(radians(MobRho));
}
