#donotrun
// _CondLyapunov
// M3Formulas/_CondLyapunov.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Integer  Sequential code    default 33964
//   Integer  Formula A (1...6)  default 2
//   Integer  Formula B (1...6)  default 3
//   Integer  Freq Hi            default 2
//   Integer  Freq Lo            default 0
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
//
// The modification involves a bit of binary maths.
//
// In "simple" words, if N = counts how many times this check occurs, and S = sequential code;
//
// N2  = N & 15          // Aexion suggested 7 but this allows longer sequences
// S   = (S >> N2)) & 1  // and 1 checks the parity
// // now force valid choices for formula A and B then ...
// if (S) then execute formula A and skip formula B
// else execute formula B and skip formula A
//
// Execute means that iter count will be set = 1 and skip = 0 of course.
//
// Luca GN 2012 (suggested by Aexion)

#group _CondLyapunov
// Sequential code
uniform int Sequential_code; slider[0,33964,67928]
// Formula A (1...6)
uniform int Formula_A_1_6; slider[0,2,10]
// Formula B (1...6)
uniform int Formula_B_1_6; slider[0,3,10]
#group default

void mb3d_condlyapunov_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	int t1 = it.bFirstIt + 1;
	int eax = Sequential_code;
	int edx = t1 & 15;
	for (;;) {
		int t40 = edx - 1;
		if (t40 <= 0) break;
		eax = eax >> 1;
		edx = t40;
	}
	int t2 = eax & 1;
	bool t3 = t2 == 0;
	bool t4 = Formula_A_1_6 < 1;
	bool t5 = Formula_A_1_6 <= 6;
	bool t6 = t4 || t5 || (!t4 && !t5);
	bool t7 = Formula_B_1_6 < 1;
	bool t8 = Formula_B_1_6 <= 6;
	bool t9 = t7 || t8 || (!t7 && !t8);
	bool t10 = t3 && t6 && t9;
	int t11 = (t7 ? 1 : t8 ? Formula_B_1_6 : 6) * 4;
	int t12 = (t4 ? 1 : t5 ? Formula_A_1_6 : 6) * 4;
	int t13 = t10 ? t11 + 0x00600148 : t12 + 0x00600148;
	bool t14 = t11 == 4;
	bool t15 = t12 == 4;
	bool t16 = t12 == 8;
	bool t17 = t12 == 12;
	bool t18 = t12 == 16;
	bool t19 = t12 == 20;
	int t20 = (t15 ? it.nHybrid[0] : t16 ? it.nHybrid[1] : t17 ? it.nHybrid[2] : t18 ? it.nHybrid[3] : t19 ? it.nHybrid[4] : it.nHybrid[5]) >= 0 ? t2 : t2 | 0x80000000;
	int t21 = t15 ? t20 : it.nHybrid[0];
	bool t22 = t11 == 8;
	int t23 = t16 ? t20 : it.nHybrid[1];
	bool t24 = t11 == 12;
	int t25 = t17 ? t20 : it.nHybrid[2];
	bool t26 = t11 == 16;
	int t27 = t18 ? t20 : it.nHybrid[3];
	bool t28 = t11 == 20;
	int t29 = t19 ? t20 : it.nHybrid[4];
	int t30 = t12 == 24 ? t20 : it.nHybrid[5];
	int t31 = (t14 ? it.nHybrid[0] : t22 ? it.nHybrid[1] : t24 ? it.nHybrid[2] : t26 ? it.nHybrid[3] : t28 ? it.nHybrid[4] : it.nHybrid[5]) >= 0 ? 0 : 0x80000000;
	int t32 = t14 ? t31 : it.nHybrid[0];
	int t33 = t22 ? t31 : it.nHybrid[1];
	int t34 = t24 ? t31 : it.nHybrid[2];
	int t35 = t26 ? t31 : it.nHybrid[3];
	int t36 = t28 ? t31 : it.nHybrid[4];
	int t37 = t11 == 24 ? t31 : it.nHybrid[5];
	int t38 = !t3 && t9 && t6 && (t15 ? t32 : t16 ? t33 : t17 ? t34 : t18 ? t35 : t19 ? t36 : t37) >= 0 ? 1 : 0x80000001;
	int t39 = t10 ? ((t14 ? t21 : t22 ? t23 : t24 ? t25 : t26 ? t27 : t28 ? t29 : t30) >= 0 ? 1 : 0x80000001) : t38;
	it.nHybrid[0] = t13 == 0x0060014C ? t39 : t10 ? t21 : t32;
	it.nHybrid[1] = t13 == 0x00600150 ? t39 : t10 ? t23 : t33;
	it.nHybrid[2] = t13 == 0x00600154 ? t39 : t10 ? t25 : t34;
	it.nHybrid[3] = t13 == 0x00600158 ? t39 : t10 ? t27 : t35;
	it.nHybrid[4] = t13 == 0x0060015C ? t39 : t10 ? t29 : t36;
	it.nHybrid[5] = t13 == 0x00600160 ? t39 : t10 ? t30 : t37;
	it.bFirstIt = t1;
}
