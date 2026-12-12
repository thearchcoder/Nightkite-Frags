#donotrun
// _CondItcountSwX2
// M3Formulas/_CondItcountSwX2.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Integer  ExecCnt value A (1...100)  default 1
//   Integer  Formula nr A (1...6)       default 2
//   Integer  ItCount If Lo A (0...100)  default 2
//   Integer  ItCount If Eq A (0...100)  default 0
//   Integer  ItCount If Hi A (0...100)  default 1
//   Integer  ExecCnt value B (1...100)  default 3
//   Integer  Formula nr B (1...6)       default 3
//   Integer  ItCount If Lo B (0...100)  default 0
//   Integer  ItCount If Eq B (0...100)  default 3
//   Integer  ItCount If Hi B (0...100)  default 1
// Reads memory at a computed index (turned into a select over 6 entries)
// Writes memory at a computed index (turned into selects over 6 entries)
//
// Description:
//
// Warning! Use at your risk, if misused this can freeze the program.
//
// BE SURE TO READ the instructions of _CondItcountSwitch before using it.
//
// This is just an extended version because you can manipulate the itercounts of
// two formulas instead of one. Do NOT mess too much with this btw,
// or weird things can happen. But if you know what you are doing,
// this switch can do amazing things!

#group _CondItcountSwX2
// ExecCnt value A (1...100)
uniform int ExecCnt_value_A_1_100; slider[0,1,10]
// Formula nr A (1...6)
uniform int Formula_nr_A_1_6; slider[0,2,10]
// ItCount If Lo A (0...100)
uniform int ItCount_If_Lo_A_0_100; slider[0,2,10]
// ItCount If Eq A (0...100)
uniform int ItCount_If_Eq_A_0_100; slider[0,0,10]
// ItCount If Hi A (0...100)
uniform int ItCount_If_Hi_A_0_100; slider[0,1,10]
// ExecCnt value B (1...100)
uniform int ExecCnt_value_B_1_100; slider[0,3,10]
// Formula nr B (1...6)
uniform int Formula_nr_B_1_6; slider[0,3,10]
// ItCount If Lo B (0...100)
uniform int ItCount_If_Lo_B_0_100; slider[0,0,10]
// ItCount If Eq B (0...100)
uniform int ItCount_If_Eq_B_0_100; slider[0,3,10]
// ItCount If Hi B (0...100)
uniform int ItCount_If_Hi_B_0_100; slider[0,1,10]
#group default

void mb3d_conditcountswx2_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	int t1 = it.bFirstIt + 1;
	int t2 = ExecCnt_value_B_1_100 < 1 ? 1 : ExecCnt_value_B_1_100 <= 100 ? ExecCnt_value_B_1_100 : 100;
	bool t3 = t1 < t2;
	bool t4 = ItCount_If_Lo_B_0_100 < 0;
	bool t5 = ItCount_If_Lo_B_0_100 <= 100;
	bool t6 = Formula_nr_B_1_6 < 1;
	bool t7 = Formula_nr_B_1_6 <= 6;
	bool t8 = t6 || t7 || (!t6 && !t7);
	bool t9 = t3 && (t4 || t5 || (!t4 && !t5)) && t8;
	int t10 = (t6 ? 1 : t7 ? Formula_nr_B_1_6 : 6) * 4;
	bool t11 = t10 == 4;
	int t12 = ExecCnt_value_A_1_100 < 1 ? 1 : ExecCnt_value_A_1_100 <= 100 ? ExecCnt_value_A_1_100 : 100;
	bool t13 = t1 < t12;
	bool t14 = ItCount_If_Lo_A_0_100 < 0;
	bool t15 = ItCount_If_Lo_A_0_100 <= 100;
	bool t16 = Formula_nr_A_1_6 < 1;
	bool t17 = Formula_nr_A_1_6 <= 6;
	bool t18 = t16 || t17 || (!t16 && !t17);
	bool t19 = t13 && (t14 || t15 || (!t14 && !t15)) && t18;
	int t20 = (t16 ? 1 : t17 ? Formula_nr_A_1_6 : 6) * 4;
	bool t21 = t20 == 4;
	bool t22 = t20 == 8;
	bool t23 = t20 == 12;
	bool t24 = t20 == 16;
	bool t25 = t20 == 20;
	bool t26 = (t21 ? it.nHybrid[0] : t22 ? it.nHybrid[1] : t23 ? it.nHybrid[2] : t24 ? it.nHybrid[3] : t25 ? it.nHybrid[4] : it.nHybrid[5]) >= 0;
	int t27 = t14 ? 0 : t15 ? ItCount_If_Lo_A_0_100 : 100;
	int t28 = t26 ? t27 : t27 | 0x80000000;
	bool t29 = ItCount_If_Eq_A_0_100 < 0;
	bool t30 = ItCount_If_Eq_A_0_100 <= 100;
	bool t31 = !t13 && t1 == t12 && (t29 || t30 || (!t29 && !t30)) && t18;
	int t32 = t29 ? 0 : t30 ? ItCount_If_Eq_A_0_100 : 100;
	int t33 = t26 ? t32 : t32 | 0x80000000;
	int t34 = ItCount_If_Hi_A_0_100 < 0 ? 0 : ItCount_If_Hi_A_0_100 <= 100 ? ItCount_If_Hi_A_0_100 : 100;
	int t35 = t26 ? t34 : t34 | 0x80000000;
	int t36 = t19 ? (t21 ? t28 : it.nHybrid[0]) : t31 ? (t21 ? t33 : it.nHybrid[0]) : t21 ? t35 : it.nHybrid[0];
	bool t37 = t10 == 8;
	int t38 = t19 ? (t22 ? t28 : it.nHybrid[1]) : t31 ? (t22 ? t33 : it.nHybrid[1]) : t22 ? t35 : it.nHybrid[1];
	bool t39 = t10 == 12;
	int t40 = t19 ? (t23 ? t28 : it.nHybrid[2]) : t31 ? (t23 ? t33 : it.nHybrid[2]) : t23 ? t35 : it.nHybrid[2];
	bool t41 = t10 == 16;
	int t42 = t19 ? (t24 ? t28 : it.nHybrid[3]) : t31 ? (t24 ? t33 : it.nHybrid[3]) : t24 ? t35 : it.nHybrid[3];
	bool t43 = t10 == 20;
	int t44 = t19 ? (t25 ? t28 : it.nHybrid[4]) : t31 ? (t25 ? t33 : it.nHybrid[4]) : t25 ? t35 : it.nHybrid[4];
	bool t45 = t20 == 24;
	int t46 = t19 ? (t45 ? t28 : it.nHybrid[5]) : t31 ? (t45 ? t33 : it.nHybrid[5]) : t45 ? t35 : it.nHybrid[5];
	bool t47 = (t11 ? t36 : t37 ? t38 : t39 ? t40 : t41 ? t42 : t43 ? t44 : t46) >= 0;
	int t48 = t4 ? 0 : t5 ? ItCount_If_Lo_B_0_100 : 100;
	int t49 = t47 ? t48 : t48 | 0x80000000;
	bool t50 = ItCount_If_Eq_B_0_100 < 0;
	bool t51 = ItCount_If_Eq_B_0_100 <= 100;
	bool t52 = !t3 && t1 == t2 && (t50 || t51 || (!t50 && !t51)) && t8;
	int t53 = t50 ? 0 : t51 ? ItCount_If_Eq_B_0_100 : 100;
	int t54 = t47 ? t53 : t53 | 0x80000000;
	int t55 = ItCount_If_Hi_B_0_100 < 0 ? 0 : ItCount_If_Hi_B_0_100 <= 100 ? ItCount_If_Hi_B_0_100 : 100;
	int t56 = t47 ? t55 : t55 | 0x80000000;
	bool t57 = t10 == 24;
	it.nHybrid[0] = t9 ? (t11 ? t49 : t36) : t52 ? (t11 ? t54 : t36) : t11 ? t56 : t36;
	it.nHybrid[1] = t9 ? (t37 ? t49 : t38) : t52 ? (t37 ? t54 : t38) : t37 ? t56 : t38;
	it.nHybrid[2] = t9 ? (t39 ? t49 : t40) : t52 ? (t39 ? t54 : t40) : t39 ? t56 : t40;
	it.nHybrid[3] = t9 ? (t41 ? t49 : t42) : t52 ? (t41 ? t54 : t42) : t41 ? t56 : t42;
	it.nHybrid[4] = t9 ? (t43 ? t49 : t44) : t52 ? (t43 ? t54 : t44) : t43 ? t56 : t44;
	it.nHybrid[5] = t9 ? (t57 ? t49 : t46) : t52 ? (t57 ? t54 : t46) : t57 ? t56 : t46;
	it.bFirstIt = t1;
}
