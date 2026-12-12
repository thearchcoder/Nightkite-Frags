#donotrun
// gnarly3IFS
// M3Formulas/gnarly3IFS.m3f from github.com/thargor6/mb3d
// Status: verified (12 runs only matched with x87 FPU set to double precision (its 80 bit registers round differently, so long chaotic loops make errors compound))
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Beta             default -3
//   2doubles  Scale            default 1
//   2doubles  Z add            default 0
//   Double    Y add            default 0
//   Double    X add            default 0
//   Double    Amplitude        default 0.1
//   Integer   Apply scale+add  default 0
//   Integer   Iters            default 16
//   Integer   Flip XZ (0,1)    default 0
//   Double    Alpha            default -2
//   Double    Step X           default 0.1
//   Double    Step Y           default 0.1
//   Double    OTrapClrMul      default 1
// Constants: double const0 = 1.5, double const1 = 0.1
// Has a loop
// Reads memory at a computed index (turned into a select over 2 entries)
// Reads the caller's stack above its own frame (caller_stack_*)
//
// WARNING be sure to execute this ONLY once; it is very math intensive.
// Heightmap dynamically generated from a variation of Gnarl and Vine formulas, by Mark Townsend.
// More variety of the spirals, but less regularity.
// Stunning effects can be done with this map, especially with reflections enabled.
// Try to change Alpha, Beta and steps to vary the shapes.
// Use more iters to get more details (some details will be much extruded though).
// Be careful with the 'Iters', again, because NO check is done on what you type, and more iters means more time...
// Supports colors.
// Use a negative multiplier for a different color mode (slower variation).
//
//   y' = xx + step * (sin( yy*sqrt(abs(y)) - alpha * sin(  (yy + sin(beta * yy)))))
//   x' = yy - step * (sin( xx*sqrt(abs(xx)) +  sin(  alpha  *(xx + sin(beta * xx)))))
//
// Update;  Update; Much faster computation due to an optimization suggested by Jesse.
// It ensures a quality identical as before but 5x faster.
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group gnarly3IFS
// Beta
uniform float Beta; slider[-6,-3,6]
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
uniform float Alpha; slider[-4,-2,4]
// Step X
uniform float Step_X; slider[-2,0.1,2]
// Step Y
uniform float Step_Y; slider[-2,0.1,2]
// OTrapClrMul
uniform float OTrapClrMul; slider[-2,1,2]
#group default

void mb3d_gnarly3ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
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
		float st1_next = sin(sin((sin(st1 * Beta) + st1) * Alpha) + st1 * sqrt(abs(st1))) * Step_Y + st0;
		st0 = st1 - sin(st0 * sqrt(abs(st0)) - sin(sin(st0 * Beta) + st0) * Alpha) * Step_X;
		st1 = st1_next;
	}
	float t10 = st1 - sin(st0 * sqrt(abs(st0)) - sin(sin(st0 * Beta) + st0) * Alpha) * Step_X;
	float t11 = sin(sin((sin(st1 * Beta) + st1) * Alpha) + st1 * sqrt(abs(st1))) * Step_Y + st0;
	float t12 = sqrt(t10 * t10 + t11 * t11) - sqrt(t3 * t3 + t9 * t9);
	float t13 = t8 ? t12 * Amplitude - (-t5 * 1 == -16 ? t2 : t4) : -t7;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t13 / Scale : t13;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = t8 ? abs((OTrapClrMul <= 0.0 ? sqrt(abs(t12 + 1.0 + 1.0)) : t12) * OTrapClrMul) : it.Dfree1;
}
