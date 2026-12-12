#donotrun
// ducksIFS
// M3Formulas/ducksIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double       PerIterHeight mul  default 0.7
//   2doubles     Scale              default 1
//   2doubles     Z add              default 0
//   Double       Y add              default 0
//   Double       X add              default 0
//   Double       FinalHeight mul    default 4
//   Integer      Apply scale+add    default 0
//   Integer      Iters              default 60
//   Integer      Flip XZ (0,1)      default 0
//   Double       Seed X             default 0.5602
//   Double       Seed Y             default -0.4039
//   Singleangle  DucksRotation      default 0
//   Double       OTrapClrMul        default 1
// Constants: double const0 = 0.5, double const1 = 0.03, double const2 = 0.1
// Has a loop
// Reads memory at a computed index (turned into a select over 2 entries)
// Reads the caller's stack above its own frame (caller_stack_*)
//
// WARNING be sure to execute this ONLY once; it is very math intensive.
// This is because Ducks fractal needs 50 to 100 iters to be seen clearly,
// and uses two slow functions per iter per pixel. So please be patient...
// Heightmap dynamically generated from Sam's 2D Ducks formula.
// Try to change seed to vary the shapes.
// Use more iters to get more details (some details will be much extruded though).
// Be careful with the 'Iters', again, because NO check is done on what you type, and more iters means more time...
//
// Updated; now supports colors and a formula variation (angle).
// Use a negative multiplier for a different color mode (faster variation).
//
// Updated 2; Update; Much faster computation due to an optimization suggested by Jesse.
// It ensures a quality identical as before but 5x faster.
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group ducksIFS
// PerIterHeight mul
uniform float PerIterHeight_mul; slider[-2,0.7,2]
// Scale
uniform float Scale; slider[-2,1,2]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// FinalHeight mul
uniform float FinalHeight_mul; slider[-8,4,8]
// Apply scale+add
uniform int Apply_scale_add; slider[0,0,10]
// Iters
uniform int Iters; slider[0,60,120]
// Flip XZ (0,1)
uniform int Flip_XZ_0_1; slider[0,0,10]
// Seed X
uniform float Seed_X; slider[-2,0.5602,2]
// Seed Y
uniform float Seed_Y; slider[-2,-0.4039,2]
// DucksRotation
uniform float DucksRotation; slider[-180,0,180]
// OTrapClrMul
uniform float OTrapClrMul; slider[-2,1,2]
#group default

float mb3d_ducksifs_p_sin_DucksRotation;
float mb3d_ducksifs_p_cos_DucksRotation;

void mb3d_ducksifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	int t5 = (Flip_XZ_0_1 & 1) << 4;
	bool t6 = t5 * 1 == 0;
	float t7 = t6 ? t4 : 0.0;
	bool t8 = abs(t7) <= 0.03 * (abs(FinalHeight_mul) + 0.1) + it.Rold;
	int tmp4 = int(roundEven(float(Iters)));
	float st2 = 0.0;
	float st1 = t6 ? t2 : t4;
	float st0 = t3;
	for (;;) {
		int t15 = tmp4 - 1;
		if (t15 <= 0) break;
		float t16 = 0.5 * log(st0 * st0 + st1 * st1) + Seed_X;
		float t17 = atan(abs(st0), st1) + Seed_Y;
		float t18 = t16 * mb3d_ducksifs_p_sin_DucksRotation + t17 * mb3d_ducksifs_p_cos_DucksRotation;
		float t19 = t16 * mb3d_ducksifs_p_cos_DucksRotation - t17 * mb3d_ducksifs_p_sin_DucksRotation;
		tmp4 = t15;
		st2 = st2 * PerIterHeight_mul + sqrt(t18 * t18 + t19 * t19);
		st1 = t19;
		st0 = t18;
	}
	float t9 = 0.5 * log(st0 * st0 + st1 * st1) + Seed_X;
	float t10 = atan(abs(st0), st1) + Seed_Y;
	float t11 = t9 * mb3d_ducksifs_p_sin_DucksRotation + t10 * mb3d_ducksifs_p_cos_DucksRotation;
	float t12 = t9 * mb3d_ducksifs_p_cos_DucksRotation - t10 * mb3d_ducksifs_p_sin_DucksRotation;
	float t13 = log(st2 * PerIterHeight_mul + sqrt(t11 * t11 + t12 * t12) + 1.0);
	float t14 = t8 ? t13 / float(Iters) * FinalHeight_mul - (-t5 * 1 == -16 ? t2 : t4) : -t7;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t14 / Scale : t14;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = t8 ? abs((OTrapClrMul <= 0.0 ? t13 * t13 : t13) * OTrapClrMul) : it.Dfree1;
}

void mb3d_ducksifs_prepare() {
	mb3d_ducksifs_p_sin_DucksRotation = sin(radians(DucksRotation));
	mb3d_ducksifs_p_cos_DucksRotation = cos(radians(DucksRotation));
}
