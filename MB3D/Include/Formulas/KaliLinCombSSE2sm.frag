#donotrun
// KaliLinCombSSE2sm
// M3Formulas/KaliLinCombSSE2sm.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SSE2
// Parameters
//   Integer  Integer power 2..9  default 2
// Constants: double const0 = 0

#group KaliLinCombSSE2sm
// Integer power 2..9
uniform int Integer_power_2_9; slider[0,2,10]
#group default

void mb3d_kalilincombsse2sm_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	int t1 = int(uint(Integer_power_2_9) >> 1);
	bool t2 = t1 == 3;
	int t3 = t1 - 2;
	bool t4 = t3 < 0;
	bool t5 = !t2 && t4;
	bool t6 = t3 - 2 < 0;
	bool t7 = t5 && t6;
	bool t8 = (Integer_power_2_9 & 1) == 1;
	bool t9 = t7 && !t8;
	bool t10 = t2 && t4;
	bool t11 = t10 && t6;
	bool t12 = t11 && !t8;
	bool t13 = !t2 && !t4;
	bool t14 = t13 || (t2 && !t4);
	bool t15 = t14 && t6;
	bool t16 = t9 || t12 || (t15 && !t8);
	bool t17 = it.bFirstIt == 0;
	float t18 = t17 ? z : it.Deriv3;
	float t19 = t17 ? y : it.Dfree2;
	float t20 = t18 * t18 - t19 * t19;
	float t21 = t20 + it.J3;
	float t22 = t17 ? z : it.Deriv2;
	float t23 = t17 ? x : it.Dfree1;
	float t24 = t22 * t22 - t23 * t23;
	float t25 = t24 + it.J3;
	float t26 = t21 + t25;
	float t27 = t23 * t22;
	float t28 = t27 + t27;
	float t29 = t28 + it.J1;
	float t30 = t19 * t18;
	float t31 = t30 + t30;
	float t32 = t31 + it.J2;
	float t33 = t32 + t29;
	float t34 = sqrt(0.5 * (t25 * t25 + t29 * t29 + (t21 * t21 + t32 * t32)) / (t33 * t33 + t26 * t26));
	float t35 = t20 * t18 - t31 * t19;
	float t36 = t35 + it.J3;
	float t37 = t24 * t22 - t28 * t23;
	float t38 = t37 + it.J3;
	float t39 = t36 + t38;
	float t40 = t28 * t22 + t24 * t23;
	float t41 = t40 + it.J1;
	float t42 = t31 * t18 + t20 * t19;
	float t43 = t42 + it.J2;
	float t44 = t43 + t41;
	float t45 = sqrt(0.5 * (t38 * t38 + t41 * t41 + (t36 * t36 + t43 * t43)) / (t44 * t44 + t39 * t39));
	float t46 = t20 * t20 - t31 * t31;
	float t47 = t35 * t35 - t42 * t42;
	float t48 = t13 ? t46 : t47;
	float t49 = t48 + it.J3;
	float t50 = t24 * t24 - t28 * t28;
	float t51 = t37 * t37 - t40 * t40;
	float t52 = t13 ? t50 : t51;
	float t53 = t52 + it.J3;
	float t54 = t49 + t53;
	float t55 = t28 * t24;
	float t56 = t55 + t55;
	float t57 = t40 * t37;
	float t58 = t57 + t57;
	float t59 = t13 ? t56 : t58;
	float t60 = t59 + it.J1;
	float t61 = t31 * t20;
	float t62 = t61 + t61;
	float t63 = t42 * t35;
	float t64 = t63 + t63;
	float t65 = t13 ? t62 : t64;
	float t66 = t65 + it.J2;
	float t67 = t66 + t60;
	float t68 = sqrt(0.5 * (t53 * t53 + t60 * t60 + (t49 * t49 + t66 * t66)) / (t67 * t67 + t54 * t54));
	bool t69 = t5 && !t6;
	bool t70 = t10 && !t6;
	bool t71 = (t69 || t70 || (t14 && !t6)) && !t8;
	float t72 = t69 ? t46 : t70 ? t47 : t48 * t48 - t65 * t65;
	float t73 = t72 + it.J3;
	float t74 = t69 ? t50 : t70 ? t51 : t52 * t52 - t59 * t59;
	float t75 = t74 + it.J3;
	float t76 = t73 + t75;
	float t77 = t59 * t52;
	float t78 = t69 ? t56 : t70 ? t58 : t77 + t77;
	float t79 = t78 + it.J1;
	float t80 = t65 * t48;
	float t81 = t69 ? t62 : t70 ? t64 : t80 + t80;
	float t82 = t81 + it.J2;
	float t83 = t82 + t79;
	float t84 = sqrt(0.5 * (t75 * t75 + t79 * t79 + (t73 * t73 + t82 * t82)) / (t83 * t83 + t76 * t76));
	bool t85 = t7 && t8;
	bool t86 = t11 && t8;
	bool t87 = t85 || t86 || (t15 && t8);
	float t88 = (t87 ? (t85 ? t35 : t86 ? t35 * t18 - t42 * t19 : t48 * t18 - t65 * t19) : t72 * t18 - t81 * t19) + it.J3;
	float t89 = (t87 ? (t85 ? t37 : t86 ? t37 * t22 - t40 * t23 : t52 * t22 - t59 * t23) : t74 * t22 - t78 * t23) + it.J3;
	float t90 = t88 + t89;
	float t91 = (t87 ? (t85 ? t40 : t86 ? t40 * t22 + t37 * t23 : t59 * t22 + t52 * t23) : t78 * t22 + t74 * t23) + it.J1;
	float t92 = (t87 ? (t85 ? t42 : t86 ? t42 * t18 + t35 * t19 : t65 * t18 + t48 * t19) : t81 * t18 + t72 * t19) + it.J2;
	float t93 = t92 + t91;
	float t94 = sqrt(0.5 * (t89 * t89 + t91 * t91 + (t88 * t88 + t92 * t92)) / (t93 * t93 + t90 * t90));
	x = t16 ? (t9 ? t26 * t34 : t12 ? t39 * t45 : t54 * t68) : t71 ? t76 * t84 : t90 * t94;
	y = t16 ? (t9 ? t33 * t34 : t12 ? t44 * t45 : t67 * t68) : t71 ? t83 * t84 : t93 * t94;
	z = t17 ? 0.0 : z;
	it.bFirstIt = t17 ? it.bFirstIt + 1 : it.bFirstIt;
	it.Dfree1 = t16 ? (t9 ? t29 : t12 ? t41 : t60) : t71 ? t79 : t91;
	it.Dfree2 = t16 ? (t9 ? t32 : t12 ? t43 : t66) : t71 ? t82 : t92;
	it.Deriv2 = t16 ? (t9 ? t25 : t12 ? t38 : t53) : t71 ? t75 : t89;
	it.Deriv3 = t16 ? (t9 ? t21 : t12 ? t36 : t49) : t71 ? t73 : t88;
}
