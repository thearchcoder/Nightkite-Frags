#donotrun
// GeneralQuat
// M3Formulas/GeneralQuat.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=4, SIPOWER=2
// Parameters
//   Integer  IJ yz  default 4
//   Integer  JI yz  default 4
//   Integer  JJ zz  default -2
//   Integer  IK yw  default -3
//   Integer  KI yw  default -3
//   Integer  JK zw  default 1
//   Integer  KJ zw  default 1
//   Integer  KK ww  default 2
// Reads memory at a computed index (turned into a select over 4 entries)
// Writes memory at a computed index (turned into selects over 4 entries)
//
// Description:
//
// A generalization of a power 2 formula with 4 components.
//
// The user values are in the range of 1 to 4, positive or negative.
// They represents the 4d vector component to which the term is added, or subtracted if negative.
// 1: real part (X)
// 2: i(maginary) part (Y)
// 3: j (Z)
// 4: k (W)
//
// The squaring part looks like this:
// (x,iy,jz,kw)² = xx + i 2xy + j 2xz + ij yz + ji yz - yy + jj zz + k 2xw + ik yw + ki yw + jk zw + kj zw + kk ww
//
// Where the basic components are fix:
// x' = x*x - y*y  + Cx
// y' = 2*x*y      + Cy
// z' = 2*x*z      + Cz
// w' = 2*x*w      + Cw
//
// And all other terms can be user specified, depending on the desired result of i,j and k combinations:
// ij yz + ji yz + jj zz + ik yw + ki yw + jk zw + kj zw + kk ww
//
// The default values represents the associative and commutative version:
// x' = x*x - y*y + 2*w*z  + Cx
// y' = 2*x*y - z*z + w*w  + Cy
// z' = 2*x*z - 2*y*w      + Cz
// w' = 2*y*z + 2*x*w      + Cw

#group GeneralQuat
// IJ yz
uniform int IJ_yz; slider[0,4,10]
// JI yz
uniform int JI_yz; slider[0,4,10]
// JJ zz
uniform int JJ_zz; slider[-4,-2,10]
// IK yw
uniform int IK_yw; slider[-6,-3,10]
// KI yw
uniform int KI_yw; slider[-6,-3,10]
// JK zw
uniform int JK_zw; slider[0,1,10]
// KJ zw
uniform int KJ_zw; slider[0,1,10]
// KK ww
uniform int KK_ww; slider[0,2,10]
#group default

void mb3d_generalquat_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	int t1 = KK_ww - 1;
	bool t2 = t1 < 0;
	int t3 = (!t2 ? t1 : -t1 - 2) & 3;
	bool t4 = t3 == 0;
	float ww = w * w;
	int t5 = KJ_zw - 1;
	bool t6 = t5 < 0;
	int t7 = (!t6 ? t5 : -t5 - 2) & 3;
	bool t8 = t7 == 0;
	float t9 = z * w;
	int t10 = JK_zw - 1;
	bool t11 = t10 < 0;
	int t12 = (!t11 ? t10 : -t10 - 2) & 3;
	bool t13 = t12 == 0;
	int t14 = KI_yw - 1;
	bool t15 = t14 < 0;
	int t16 = (!t15 ? t14 : -t14 - 2) & 3;
	bool t17 = t16 == 0;
	float t18 = w * y;
	int t19 = IK_yw - 1;
	bool t20 = t19 < 0;
	int t21 = (!t20 ? t19 : -t19 - 2) & 3;
	bool t22 = t21 == 0;
	int t23 = JJ_zz - 1;
	bool t24 = t23 < 0;
	int t25 = (!t24 ? t23 : -t23 - 2) & 3;
	bool t26 = t25 == 0;
	float zz = z * z;
	int t27 = JI_yz - 1;
	bool t28 = t27 < 0;
	int t29 = (!t28 ? t27 : -t27 - 2) & 3;
	bool t30 = t29 == 0;
	float t31 = z * y;
	int t32 = IJ_yz - 1;
	bool t33 = t32 < 0;
	int t34 = (!t33 ? t32 : -t32 - 2) & 3;
	bool t35 = t34 == 0;
	float t36 = x * x - y * y;
	bool t37 = t34 == 1;
	float t38 = x * y;
	float t39 = t38 + t38;
	bool t40 = t34 == 2;
	float t41 = x * z;
	float t42 = t41 + t41;
	float t43 = x * w;
	float t44 = t43 + t43;
	float t45 = (t33 ? -t31 : t31) + (t35 ? t36 : t37 ? t39 : t40 ? t42 : t44);
	float t46 = t35 ? t45 : t36;
	bool t47 = t29 == 1;
	float t48 = t37 ? t45 : t39;
	bool t49 = t29 == 2;
	float t50 = t40 ? t45 : t42;
	float t51 = t34 == 3 ? t45 : t44;
	float t52 = (t28 ? -t31 : t31) + (t30 ? t46 : t47 ? t48 : t49 ? t50 : t51);
	float t53 = t30 ? t52 : t46;
	bool t54 = t25 == 1;
	float t55 = t47 ? t52 : t48;
	bool t56 = t25 == 2;
	float t57 = t49 ? t52 : t50;
	float t58 = t29 == 3 ? t52 : t51;
	float t59 = (t24 ? -zz : zz) + (t26 ? t53 : t54 ? t55 : t56 ? t57 : t58);
	float t60 = t26 ? t59 : t53;
	bool t61 = t21 == 1;
	float t62 = t54 ? t59 : t55;
	bool t63 = t21 == 2;
	float t64 = t56 ? t59 : t57;
	float t65 = t25 == 3 ? t59 : t58;
	float t66 = (t20 ? -t18 : t18) + (t22 ? t60 : t61 ? t62 : t63 ? t64 : t65);
	float t67 = t22 ? t66 : t60;
	bool t68 = t16 == 1;
	float t69 = t61 ? t66 : t62;
	bool t70 = t16 == 2;
	float t71 = t63 ? t66 : t64;
	float t72 = t21 == 3 ? t66 : t65;
	float t73 = (t15 ? -t18 : t18) + (t17 ? t67 : t68 ? t69 : t70 ? t71 : t72);
	float t74 = t17 ? t73 : t67;
	bool t75 = t12 == 1;
	float t76 = t68 ? t73 : t69;
	bool t77 = t12 == 2;
	float t78 = t70 ? t73 : t71;
	float t79 = t16 == 3 ? t73 : t72;
	float t80 = (t11 ? -t9 : t9) + (t13 ? t74 : t75 ? t76 : t77 ? t78 : t79);
	float t81 = t13 ? t80 : t74;
	bool t82 = t7 == 1;
	float t83 = t75 ? t80 : t76;
	bool t84 = t7 == 2;
	float t85 = t77 ? t80 : t78;
	float t86 = t12 == 3 ? t80 : t79;
	float t87 = (t6 ? -t9 : t9) + (t8 ? t81 : t82 ? t83 : t84 ? t85 : t86);
	float t88 = t8 ? t87 : t81;
	bool t89 = t3 == 1;
	float t90 = t82 ? t87 : t83;
	bool t91 = t3 == 2;
	float t92 = t84 ? t87 : t85;
	float t93 = t7 == 3 ? t87 : t86;
	float t94 = (t2 ? -ww : ww) + (t4 ? t88 : t89 ? t90 : t91 ? t92 : t93);
	x = (t4 ? t94 : t88) + it.J1;
	y = (t89 ? t94 : t90) + it.J2;
	z = (t91 ? t94 : t92) + it.J3;
	w = (t3 == 3 ? t94 : t93) + it.J4;
}
