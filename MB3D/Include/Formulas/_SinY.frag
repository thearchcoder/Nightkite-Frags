#donotrun
// _SinY
// M3Formulas/_SinY.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Integer  Index     default 1
//   Single   Offset 1  default 0
//   Single   Scale 1   default 1
//   Single   Scale 2   default 1
//   Single   Offset 2  default 0
// Reads memory at a computed index (turned into a select over 4 entries)
// Writes memory at a computed index (turned into selects over 4 entries)
//
// New added parameters:
//
// Index:
// Do this function on vectorpart:
//
// 0: x
// 1: y
// 2: z
// 3: w
//
//
// The function itself:
//
// a = Sin((a - offset1) * scale1) * scale2 + offset2

#group _SinY
// Index
uniform int Index; slider[0,1,10]
// Offset 1
uniform float Offset_1; slider[-2,0,2]
// Scale 1
uniform float Scale_1; slider[-2,1,2]
// Scale 2
uniform float Scale_2; slider[-2,1,2]
// Offset 2
uniform float Offset_2; slider[-2,0,2]
#group default

void mb3d_siny_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	int t1 = Index & 3;
	bool t2 = t1 == 0;
	bool t3 = t1 == 1;
	bool t4 = t1 == 2;
	float t5 = sin(((t2 ? x : t3 ? y : t4 ? z : w) - Offset_1) * Scale_1) * Scale_2 + Offset_2;
	x = t2 ? t5 : x;
	y = t3 ? t5 : y;
	z = t4 ? t5 : z;
	w = t1 == 3 ? t5 : w;
}
