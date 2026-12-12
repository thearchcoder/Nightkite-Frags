#donotrun
// gnarly2IFS
// M3Formulas/gnarly2IFS.m3f from github.com/thargor6/mb3d
// Status: verified (8 runs only matched with x87 FPU set to double precision (its 80 bit registers round differently, so long chaotic loops make errors compound))
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Beta             default -4
//   2doubles  Scale            default 1
//   2doubles  Z add            default 0
//   Double    Y add            default 0
//   Double    X add            default 0
//   Double    Amplitude        default 0.1
//   Integer   Apply scale+add  default 0
//   Integer   Iters            default 16
//   Integer   Flip XZ (0,1)    default 0
//   Double    Alpha            default 2
//   Double    Step             default -0.1
//   Double    Gamma            default -0.1
//   Double    OTrapClrMul      default 1
// Constants: double const0 = 1.5, double const1 = 0.1
// Has a loop
// Reads memory at a computed index (turned into a select over 2 entries)
// Reads the caller's stack above its own frame (caller_stack_*)
//
// WARNING be sure to execute this ONLY once; it is very math intensive.
// Heightmap dynamically generated from a variation of Gnarl formula, by Mark Townsend.
// This shows a variety of little spirals, and it's interesting and different from the classic one.
// Stunning effects can be done with this map, especially with reflections enabled.
// Try to change Alpha, Beta and steps to vary the shapes. Also Gamma has interesting effects.
// Use more iters to get more details (some details will be much extruded though).
// Be careful with the 'Iters', again, because NO check is done on what you type, and more iters means more time...
// Supports colors.
// Use a negative multiplier for a different color mode (slower variation).
//
//   x = x + step * (sin( Gamma *(y - xx) + sin( alpha * (y + beta * cos(y) ))))
//   y = y + step * (sin( Gamma *(y + xx)  -  alpha * sin( xx + beta * cos(xx) )))
//
//
// Update; Much faster computation due to an optimization suggested by Jesse.
// It ensures a quality identical as before but 5x faster.
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group gnarly2IFS
// Beta
uniform float Beta; slider[-8,-4,8]
// Scale
uniform float Scale; slider[-2,1,2]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Amplitude
uniform float Amplitude; slider[-2,0.1,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,0,10]
// Iters
uniform int Iters; slider[0,16,32]
// Flip XZ (0,1)
uniform int Flip_XZ_0_1; slider[0,0,10]
// Alpha
uniform float Alpha; slider[-4,2,4]
// Step
uniform float Step; slider[-2,-0.1,2]
// Gamma
uniform float Gamma_; slider[-2,-0.1,2]
// OTrapClrMul
uniform float OTrapClrMul; slider[-2,1,2]
#group default

void mb3d_gnarly2ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	int t5 = (Flip_XZ_0_1 & 1) << 4;
	bool t6 = t5 * 1 == 0;
	float t7 = t6 ? t4 : 0.0;
	bool t8 = abs(t7) <= 1.5 * (abs(Amplitude) + 0.1) + it.Rold;
	float t9 = t6 ? t2 : t4;
	int tmp4 = int(roundEven(float(Iters)));
	float st1 = t3;
	float st0 = t9;
	for (;;) {
		int t14 = tmp4 - 1;
		if (t14 <= 0) break;
		tmp4 = t14;
		float st1_next = sin(sin((cos(st0) * Beta + st0) * Alpha) + (st0 - st1) * Gamma_) * Step + st1;
		st0 = sin(sin((cos(st1) * Beta + st1) * Alpha) + (st0 + st1) * Gamma_) * Step + st0;
		st1 = st1_next;
	}
	float t10 = sin(sin((cos(st1) * Beta + st1) * Alpha) + (st0 + st1) * Gamma_) * Step + st0;
	float t11 = sin(sin((cos(st0) * Beta + st0) * Alpha) + (st0 - st1) * Gamma_) * Step + st1;
	float t12 = sqrt(t10 * t10 + t11 * t11) - sqrt(t3 * t3 + t9 * t9);
	float t13 = t8 ? t12 * Amplitude - (-t5 * 1 == -16 ? t2 : t4) : -t7;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t13 / Scale : t13;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = t8 ? abs((OTrapClrMul <= 0.0 ? sqrt(abs(t12 + 1.0 + 1.0)) : t12) * OTrapClrMul) : it.Dfree1;
}
