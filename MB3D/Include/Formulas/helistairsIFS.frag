#donotrun
// helistairsIFS
// M3Formulas/helistairsIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         OTrapOffset       default 0
//   2doubles       Scale             default 2
//   2doubles       Z add             default 0
//   Double         Y add             default 0
//   Double         X add             default 0
//   Integer        Apply scale+add   default 0
//   Double         OTrapOnIts        default 0.25
//   3singleangles  Rotate            default 0
//   Integer        Stair N           default 9
//   Double         Hstep/Style       default -0.35
//   Double         Thick             default 0.05
//   Double         Position/Squarry  default 1
//   Double         Wstep             default 0.45
// Constants: double const0 = 1.5707963267948966, double const1 = 0.15915494309189535, double const2 = 6.283185307179586, double const3 = 0.5, double const4 = 0.5
//
// Infinite staircase.
// Some code (normal style);
//
// u = atan2(y,x); v = sqrt(x*x+y*y);
// h2 = Hstep/2; h3 = n*Hstep;
// split(u * n / twopi,intpu,fracpu);
// u = fracpu *twopi/n;
// z = (z-intpu*Hstep);
// split(z/h3,intpz,fracpz);
// z = z-intpz*h3;
// DE = -u;
// if (u-h2 > -z) DE = z-h2;
// else if (u+h2 < -z) DE = z+h2;
// DE = abs(DE) - Thick;
// v = abs(v - Position);
// v = abs(v - Wstep);
// DE = max(DE,v);
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range
// signbit(x) true if the sign bit is set (also for -0.0)

#group helistairsIFS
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
// Stair N
uniform int Stair_N; slider[0,9,18]
// Hstep/Style
uniform float Hstep_Style; slider[-2,-0.35,2]
// Thick
uniform float Thick; slider[-2,0.05,2]
// Position/Squarry
uniform float Position_Squarry; slider[-2,1,2]
// Wstep
uniform float Wstep; slider[-2,0.45,2]
#group default

mat3 mb3d_helistairsifs_m0;

const float mb3d_helistairsifs_TWO_PI = 6.283185307179586;
const float mb3d_helistairsifs_INV_TWO_PI = 0.15915494309189535;

void mb3d_helistairsifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	bool t5 = !m3_signbit(Hstep_Style);
	float t6 = t2 * mb3d_helistairsifs_m0[1][0] + t3 * mb3d_helistairsifs_m0[1][1] + t4 * mb3d_helistairsifs_m0[1][2];
	float t7 = t2 * mb3d_helistairsifs_m0[0][0] + t3 * mb3d_helistairsifs_m0[0][1] + t4 * mb3d_helistairsifs_m0[0][2];
	float t8 = mb3d_helistairsifs_INV_TWO_PI * atan(t6, t7) * float(Stair_N);
	float t9 = float(int(roundEven(t8)));
	float t10 = -abs(Hstep_Style);
	float t11 = t2 * mb3d_helistairsifs_m0[2][0] + t3 * mb3d_helistairsifs_m0[2][1] + t4 * mb3d_helistairsifs_m0[2][2] + t9 * t10;
	float t12 = abs(t10 * float(Stair_N));
	float t13 = roundEven(t11 / t12) * t12;
	float t14 = t11 - t13;
	float t15 = 0.5 * t10;
	float t16 = abs(abs(t14) + t15);
	float t17 = mb3d_helistairsifs_TWO_PI * (t8 - t9) / float(Stair_N);
	float t18 = !m3_signbit(t14) ? -t17 : t17;
	float t19 = (t16 < t18 ? t18 : t16) - Thick;
	float t20 = (Position_Squarry > 0.0 ? sqrt(t7 * t7 + t6 * t6) : abs(t7) < abs(t6) ? abs(t6) : abs(t7)) - abs(Position_Squarry);
	float t21 = t20 - Wstep;
	float t22 = t19 < t21 ? t21 : t19;
	float t23 = t20 + Wstep;
	float t24 = t13 - t11;
	bool t25 = t17 - t15 < t24;
	bool t26 = t17 + t15 < t24;
	float t27 = abs(t25 ? t14 - t15 : t26 ? -t17 : t14 + t15) - Thick;
	float t28 = abs(t20) - Wstep;
	float t29 = t5 ? (t22 < t23 ? t22 : t23) : !t5 && (t25 || !t26 || (!t25 && t26)) && t27 < t28 ? t28 : t27;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t29 / Scale : t29;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = abs(OTrapOffset + float(it.ItResultI) * OTrapOnIts);
}

void mb3d_helistairsifs_prepare() {
	mb3d_helistairsifs_m0 = m3_rot3(Rotate_X, Rotate_Y, Rotate_Z);
}
