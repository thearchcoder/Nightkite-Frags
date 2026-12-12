#donotrun
// _CondItcountR
// M3Formulas/_CondItcountR.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Dsquare  R1                 default 1
//   Dsquare  R2                 default 2
//   Integer  Formula nr (1..6)  default 2
//   Integer  ItCount R<R1       default 0
//   Integer  ItCount R1<R<R2    default 1
//   Integer  ItCount R>R2       default 2
// Reads memory at a computed index (turned into a select over 6 entries)
// Writes memory at a computed index (turned into selects over 6 entries)
//
// Description:
//
// This formula modifies the iteration count on another formula by a condition on the current 3d vector length (R):
//
// if R < R1 { ItCount[Formula[Formula nr]] = ItCount_R<R1 }
// else
// if R < R2 { ItCount[Formula[Formula nr]] = ItCount_R1<R<R2 }
// else
// { ItCount[Formula[Formula nr]] = ItCount_R>R2 }
//
//
// Use a high value like 1e30 for R2 to disable the condition R>R2.
// A zero value for R1 disables the condition R<R1.
//
// Because the formula iteration counts are not resetted on iteration start, you should only modify formulas that are following this one.
// Else the initial iteration count of the modified formula depends on the last mofification of a previous iteration loop.

#group _CondItcountR
// R1
uniform float R1; slider[-2,1,2]
// R2
uniform float R2; slider[-4,2,4]
// Formula nr (1..6)
uniform int Formula_nr_1_6; slider[0,2,10]
// ItCount R<R1
uniform int ItCount_R_R1; slider[0,0,10]
// ItCount R1<R<R2
uniform int ItCount_R1_R_R2; slider[0,1,10]
// ItCount R>R2
uniform int ItCount_R_R2; slider[0,2,10]
#group default

void mb3d_conditcountr_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	int t1 = (Formula_nr_1_6 < 1 ? 1 : Formula_nr_1_6 <= 6 ? Formula_nr_1_6 : 6) * 4;
	bool t2 = t1 == 4;
	bool t3 = t1 == 8;
	bool t4 = t1 == 12;
	bool t5 = t1 == 16;
	bool t6 = t1 == 20;
	int t7 = !((R1 * R1) < it.Rout) ? ItCount_R_R1 : !((R2 * R2) < it.Rout) ? ItCount_R1_R_R2 : ItCount_R_R2;
	int t8 = t7 < 0 ? 0 : t7 <= 0x0001869F ? t7 : 0x0001869F;
	int t9 = (t2 ? it.nHybrid[0] : t3 ? it.nHybrid[1] : t4 ? it.nHybrid[2] : t5 ? it.nHybrid[3] : t6 ? it.nHybrid[4] : it.nHybrid[5]) >= 0 ? t8 : t8 | 0x80000000;
	it.nHybrid[0] = t2 ? t9 : it.nHybrid[0];
	it.nHybrid[1] = t3 ? t9 : it.nHybrid[1];
	it.nHybrid[2] = t4 ? t9 : it.nHybrid[2];
	it.nHybrid[3] = t5 ? t9 : it.nHybrid[3];
	it.nHybrid[4] = t6 ? t9 : it.nHybrid[4];
	it.nHybrid[5] = t1 == 24 ? t9 : it.nHybrid[5];
}
