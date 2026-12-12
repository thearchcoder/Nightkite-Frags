#donotrun
// _CondItcountSwitch
// M3Formulas/_CondItcountSwitch.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Integer  ExecCnt value (1...100)  default 1
//   Integer  Formula nr (1...6)       default 2
//   Integer  ItCount If Lo (0...100)  default 5
//   Integer  ItCount If Eq (0...100)  default 0
//   Integer  ItCount If Hi (0...100)  default 0
// Reads memory at a computed index (turned into a select over 6 entries)
// Writes memory at a computed index (turned into selects over 6 entries)
//
// Description:
//
// Warning! Use at your risk, if misused this can freeze the program.
//
// Put other two formulas in the alternation BEFORE pressing calculate.
// I reccomend to use more than just three formulas in total btw to
// justify the use of this switch...
//
// If possible avoid to use this in association with AboxVaryScale
// or other iter-dependent formulas.
//
// Best used with IFS formulas, less useful with bulbs but still interesting in some cases.
//
// This formula modifies the iteration count (depending on how many
// times it's executed) of another formula that MUST exist or the
// program may freeze:
//
// if ExecCount < CVal { ItCount[Formula[Formula nr]] = ICILO }
// else
// if ExecCount = CVal { ItCount[Formula[Formula nr]] = ICIEQ }
// else
// { ItCount[Formula[Formula nr]] = ICIHI }
//
// Because the formula iteration counts are not resetted on iteration start, you should only modify formulas that are following this one.
// Else the initial iteration count of the modified formula depends on the last mofification of a previous iteration loop.

#group _CondItcountSwitch
// ExecCnt value (1...100)
uniform int ExecCnt_value_1_100; slider[0,1,10]
// Formula nr (1...6)
uniform int Formula_nr_1_6; slider[0,2,10]
// ItCount If Lo (0...100)
uniform int ItCount_If_Lo_0_100; slider[0,5,10]
// ItCount If Eq (0...100)
uniform int ItCount_If_Eq_0_100; slider[0,0,10]
// ItCount If Hi (0...100)
uniform int ItCount_If_Hi_0_100; slider[0,0,10]
#group default

void mb3d_conditcountswitch_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	int t1 = it.bFirstIt + 1;
	int t2 = ExecCnt_value_1_100 < 1 ? 1 : ExecCnt_value_1_100 <= 100 ? ExecCnt_value_1_100 : 100;
	bool t3 = t1 < t2;
	bool t4 = ItCount_If_Lo_0_100 < 0;
	bool t5 = ItCount_If_Lo_0_100 <= 100;
	bool t6 = Formula_nr_1_6 < 1;
	bool t7 = Formula_nr_1_6 <= 6;
	bool t8 = t6 || t7 || (!t6 && !t7);
	bool t9 = t3 && (t4 || t5 || (!t4 && !t5)) && t8;
	int t10 = (t6 ? 1 : t7 ? Formula_nr_1_6 : 6) * 4;
	bool t11 = t10 == 4;
	bool t12 = t10 == 8;
	bool t13 = t10 == 12;
	bool t14 = t10 == 16;
	bool t15 = t10 == 20;
	bool t16 = (t11 ? it.nHybrid[0] : t12 ? it.nHybrid[1] : t13 ? it.nHybrid[2] : t14 ? it.nHybrid[3] : t15 ? it.nHybrid[4] : it.nHybrid[5]) >= 0;
	int t17 = t4 ? 0 : t5 ? ItCount_If_Lo_0_100 : 100;
	int t18 = t16 ? t17 : t17 | 0x80000000;
	bool t19 = ItCount_If_Eq_0_100 < 0;
	bool t20 = ItCount_If_Eq_0_100 <= 100;
	bool t21 = !t3 && t1 == t2 && (t19 || t20 || (!t19 && !t20)) && t8;
	int t22 = t19 ? 0 : t20 ? ItCount_If_Eq_0_100 : 100;
	int t23 = t16 ? t22 : t22 | 0x80000000;
	int t24 = ItCount_If_Hi_0_100 < 0 ? 0 : ItCount_If_Hi_0_100 <= 100 ? ItCount_If_Hi_0_100 : 100;
	int t25 = t16 ? t24 : t24 | 0x80000000;
	bool t26 = t10 == 24;
	it.nHybrid[0] = t9 ? (t11 ? t18 : it.nHybrid[0]) : t21 ? (t11 ? t23 : it.nHybrid[0]) : t11 ? t25 : it.nHybrid[0];
	it.nHybrid[1] = t9 ? (t12 ? t18 : it.nHybrid[1]) : t21 ? (t12 ? t23 : it.nHybrid[1]) : t12 ? t25 : it.nHybrid[1];
	it.nHybrid[2] = t9 ? (t13 ? t18 : it.nHybrid[2]) : t21 ? (t13 ? t23 : it.nHybrid[2]) : t13 ? t25 : it.nHybrid[2];
	it.nHybrid[3] = t9 ? (t14 ? t18 : it.nHybrid[3]) : t21 ? (t14 ? t23 : it.nHybrid[3]) : t14 ? t25 : it.nHybrid[3];
	it.nHybrid[4] = t9 ? (t15 ? t18 : it.nHybrid[4]) : t21 ? (t15 ? t23 : it.nHybrid[4]) : t15 ? t25 : it.nHybrid[4];
	it.nHybrid[5] = t9 ? (t26 ? t18 : it.nHybrid[5]) : t21 ? (t26 ? t23 : it.nHybrid[5]) : t26 ? t25 : it.nHybrid[5];
	it.bFirstIt = t1;
}
