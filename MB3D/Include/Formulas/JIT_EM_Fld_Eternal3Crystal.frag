#donotrun
// JIT_EM_Fld_Eternal3Crystal
// EM_JIT_M3Formulas/JIT_EM_Fld_Eternal3Crystal.m3f from github.com/thargor6/mb3d
// Status: translated from Pascal, matches bit for bit on 1800 random inputs
// Converted to single precision for Fragmentarium
//
// Translated from the Pascal source
// Options: DESCALE=0.5, SIPOW=2, VERSION=9
// Parameters
//   Double  AdditionW   default 0
//   Double  Fold        default 1
//   Double  Scaleing    default 2
//   Double  vAdditionX  default 0
//   Double  vAdditionY  default 0
//   Double  vAdditionZ  default 0
//
// Formula version 1.1
//
// 4D
// Crystal version (no negatives) of Eternal - forever long extruded mandelbrot pow 3.
//
//  * * *
// By Edgar Malinovsky
// round_int(v) = Delphi Round(v) into an Integer. Rounds ties to even as a 64 bit int and keeps the low 32 bits signed. 0 for NaN or outside -2^63..2^63-1

#group JIT_EM_Fld_Eternal3Crystal
// AdditionW
uniform float AdditionW; slider[-2,0,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Scaleing
uniform float Scaleing; slider[-4,2,4]
// vAdditionX
uniform float vAdditionX; slider[-2,0,2]
// vAdditionY
uniform float vAdditionY; slider[-2,0,2]
// vAdditionZ
uniform float vAdditionZ; slider[-2,0,2]
#group default

void mb3d_jit_em_fld_eternal3crystal_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x1, y1, z1, w1;
	int intFold;
	intFold = m3_round_int(Fold);
	x = x + abs(x - float(intFold)) - abs(x + float(intFold));
	y = y + abs(y - float(intFold)) - abs(y + float(intFold));
	z = z + abs(z - float(intFold)) - abs(z + float(intFold));
	w = w + abs(w - float(intFold)) - abs(w + float(intFold));
	x = x * Scaleing;
	y = y * Scaleing;
	z = z * Scaleing;
	w = w * Scaleing;
	x1 = x + vAdditionX;
	y1 = y + vAdditionY;
	z1 = z + vAdditionZ;
	w1 = w + AdditionW;
	x = x1 * x1 * x1 + 3.0 * x1 * y1 * y1 + 3.0 * x1 * z1 * z1 + 3.0 * x1 * w1 * w1 + 6.0 * x1 * y1 * w1 + 6.0 * x1 * z1 * w1 + 6.0 * x1 * y1 * z1;
	y = 3.0 * x1 * x1 * y1 + y1 * y1 * y1 + 2.0 * y1 * y1 * z1 + y1 * z1 * z1 + y1 * w1 * w1 + 2.0 * y1 * y1 * w1 + 2.0 * y1 * z1 * w1;
	z = 3.0 * x1 * x1 * z1 + z1 * z1 * z1 + y1 * y1 * z1 + z1 * w1 * w1 + 2.0 * y1 * z1 * w1 + 2.0 * z1 * z1 * y1 + 2.0 * y1 * z1 * w1;
	w = 3.0 * x1 * x1 * w1 + w1 * w1 * w1 + y1 * y1 * w1 + z1 * z1 * w1 + 2.0 * w1 * w1 * y1 + 2.0 * z1 * w1 * w1 + 2.0 * z1 * y1 * w1;
}
