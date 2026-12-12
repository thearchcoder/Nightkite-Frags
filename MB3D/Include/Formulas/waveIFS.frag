#donotrun
// waveIFS
// M3Formulas/waveIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Frequency        default 4
//   2doubles  Scale            default 2
//   2doubles  Z add            default 0
//   Double    Y add            default 0
//   Double    X add            default 0
//   Double    Amplitude        default 0.1
//   Integer   Apply scale+add  default 0
//   Integer   Circular         default 1
//   Integer   Flip XZ          default 0
//   Integer   Circ R off       default 0
// Reads memory at a computed index (turned into a select over 2 entries)

#group waveIFS
// Frequency
uniform float Frequency; slider[-8,4,8]
// Scale
uniform float Scale; slider[-4,2,4]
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
// Circular
uniform int Circular; slider[0,1,10]
// Flip XZ
uniform int Flip_XZ; slider[0,0,10]
// Circ R off
uniform int Circ_R_off; slider[0,0,10]
#group default

void mb3d_waveifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	bool t5 = Circular == 0;
	int t6 = (Flip_XZ & 1) << 4;
	float t7 = t6 * 1 == 0 ? t2 : t4;
	float t8 = sqrt(t7 * t7 + t3 * t3) * Frequency;
	float t9 = (t5 ? cos(t7 * Frequency) + cos(t3 * Frequency) : cos(t8)) * (t5 ? Amplitude : Circ_R_off == 0 ? Amplitude : Amplitude / (t8 + 1.0));
	float t10 = t9 - (-t6 * 1 == -16 ? t2 : t4);
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t10 / Scale : t10;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}
