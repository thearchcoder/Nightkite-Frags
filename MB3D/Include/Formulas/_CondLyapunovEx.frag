#donotrun
// _CondLyapunovEx
// M3Formulas/_CondLyapunovEx.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Integer  Sequential code        default 33964
//   Integer  Formula A (1...6)      default 2
//   Integer  Formula B (1...6)      default 3
//   Integer  I.C. Low (0 ... 100)   default 0
//   Integer  I.C. High (1 ... 100)  default 2
// Has a loop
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
// This formula modifies the iteration counts of two formulas,
// in a similar manner of Lyapunov's formula sequence style.
// Use this in some hybrids to get a better control of the flow
// than the normal CondLyapunov!
//
// The itercount can be set on a custom value 0 to 100 instead of just 1 or 0.
//
// Luca GN 2012

#group _CondLyapunovEx
// Sequential code
uniform int Sequential_code; slider[0,33964,67928]
// Formula A (1...6)
uniform int Formula_A_1_6; slider[0,2,10]
// Formula B (1...6)
uniform int Formula_B_1_6; slider[0,3,10]
// I.C. Low (0 ... 100)
uniform int I_C_Low_0_100; slider[0,0,10]
// I.C. High (1 ... 100)
uniform int I_C_High_1_100; slider[0,2,10]
#group default

void mb3d_condlyapunovex_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	int t1 = it.bFirstIt + 1;
	int eax = Sequential_code;
	int edx = t1 & 15;
	for (;;) {
		int t46 = edx - 1;
		if (t46 <= 0) break;
		eax = eax >> 1;
		edx = t46;
	}
	bool t2 = I_C_Low_0_100 < 0;
	bool t3 = I_C_Low_0_100 <= 100;
	bool t4 = Formula_A_1_6 < 1;
	bool t5 = Formula_A_1_6 <= 6;
	bool t6 = (eax & 1) == 0 && (t2 || t3 || (!t2 && !t3)) && (t4 || t5 || (!t4 && !t5));
	bool t7 = I_C_High_1_100 < 1;
	bool t8 = I_C_High_1_100 <= 100;
	bool t9 = Formula_B_1_6 < 1;
	bool t10 = Formula_B_1_6 <= 6;
	bool t11 = t6 && (t7 || t8 || (!t7 && !t8)) && (t9 || t10 || (!t9 && !t10));
	int t12 = (t9 ? 1 : t10 ? Formula_B_1_6 : 6) * 4;
	bool t13 = t12 == 4;
	int t14 = (t4 ? 1 : t5 ? Formula_A_1_6 : 6) * 4;
	bool t15 = t14 == 4;
	bool t16 = t14 == 8;
	bool t17 = t14 == 12;
	bool t18 = t14 == 16;
	bool t19 = t14 == 20;
	int t20 = t2 ? 0 : t3 ? I_C_Low_0_100 : 100;
	int t21 = t20 | 0x80000000;
	int t22 = (t15 ? it.nHybrid[0] : t16 ? it.nHybrid[1] : t17 ? it.nHybrid[2] : t18 ? it.nHybrid[3] : t19 ? it.nHybrid[4] : it.nHybrid[5]) >= 0 ? t20 : t21;
	int t23 = t15 ? t22 : it.nHybrid[0];
	bool t24 = t12 == 8;
	int t25 = t16 ? t22 : it.nHybrid[1];
	bool t26 = t12 == 12;
	int t27 = t17 ? t22 : it.nHybrid[2];
	bool t28 = t12 == 16;
	int t29 = t18 ? t22 : it.nHybrid[3];
	bool t30 = t12 == 20;
	int t31 = t19 ? t22 : it.nHybrid[4];
	bool t32 = t14 == 24;
	int t33 = t32 ? t22 : it.nHybrid[5];
	int t34 = t7 ? 1 : t8 ? I_C_High_1_100 : 100;
	int t35 = t34 | 0x80000000;
	int t36 = (t13 ? t23 : t24 ? t25 : t26 ? t27 : t28 ? t29 : t30 ? t31 : t33) >= 0 ? t34 : t35;
	int t37 = (t13 ? it.nHybrid[0] : t24 ? it.nHybrid[1] : t26 ? it.nHybrid[2] : t28 ? it.nHybrid[3] : t30 ? it.nHybrid[4] : it.nHybrid[5]) >= 0 ? t20 : t21;
	int t38 = t13 ? t37 : it.nHybrid[0];
	int t39 = t24 ? t37 : it.nHybrid[1];
	int t40 = t26 ? t37 : it.nHybrid[2];
	int t41 = t28 ? t37 : it.nHybrid[3];
	int t42 = t30 ? t37 : it.nHybrid[4];
	bool t43 = t12 == 24;
	int t44 = t43 ? t37 : it.nHybrid[5];
	int t45 = (t15 ? t38 : t16 ? t39 : t17 ? t40 : t18 ? t41 : t19 ? t42 : t44) >= 0 ? t34 : t35;
	it.nHybrid[0] = t11 ? (t13 ? t36 : t23) : t15 ? t45 : t38;
	it.nHybrid[1] = t11 ? (t24 ? t36 : t25) : t16 ? t45 : t39;
	it.nHybrid[2] = t11 ? (t26 ? t36 : t27) : t17 ? t45 : t40;
	it.nHybrid[3] = t11 ? (t28 ? t36 : t29) : t18 ? t45 : t41;
	it.nHybrid[4] = t11 ? (t30 ? t36 : t31) : t19 ? t45 : t42;
	it.nHybrid[5] = t11 ? (t43 ? t36 : t33) : t32 ? t45 : t44;
	it.bFirstIt = t1;
}
