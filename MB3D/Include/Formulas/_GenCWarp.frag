#donotrun
// _GenCWarp
// M3Formulas/_GenCWarp.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   3singleangles  C Rotation             default 0
//   Double         Theta-AnglePow         default 8
//   Double         Phi-AnglePow           default 8
//   Integer        Th(args 0-23)          default 2
//   Integer        Ph(args 0-23)          default 8
//   Integer        Recipe 0-2             default 0
//   Double         Strength (0 to 1)      default 1
//   Double         Xyz-Strength (0 to 1)  default 0
// Constants: double const0 = 1.570796
// Pops an empty x87 stack. Harmless on the CPU.
// Reads an empty x87 register. The CPU gives NaN there.
// Writes an empty x87 register
//
// Description:
// Combination of _RotateC and Aexion's "C Iteration" concept, but with "General" formula to include an immense number of combinations.
// http://www.fractalforums.com/the-3d-mandelbulb/iterating-c/
//
// Sample Aexion's code;
//
// // C transformation
// // My note - here I placed a CRotation!
// const float rc = sqrt(cx*cx + cy*cy + cz*cz);
// const float theta1 = atan2(sqrt(cx*cx + cz*cz) , cy)*8; // args can be freely selected
// const float phi1 = atan2(cz,cx)*8;  // args can be freely selected
// // this is standard recipe but you can choose from 3...
// const float sintheta1=rc * cos(theta1);
// cx = sintheta1 * cos(phi1);
// cy = sintheta1 * sin(phi1);
// cz = rc * sin(theta1);
//
// My implementation is much more flexible and complicated to be explained here. However who cares... This formula is just for fun!
//
// Here a "reference" of the meaning of some symbols.
//
// - args -
// In this section h(a,b) is C/C++ hypot() function and matches normal Euclidean metric.
// u(a,b) returns the greater value between abs(a), abs(b). It is a different metric, used in some IFS fractals like Mengers.
// d(a,b) returns the lesser value between abs(a), abs(b). Another metric...
//
// Here x is meant to be Cx, and so on...
// 00 to 05 are standard coupled signed axis in this order; x,y / x,z / y,x / y,z / z,x / z,y
// Those angles are useful to get atan2() function, or atan() (that is less symmetrical) - see also tweaks.
// 06 to 11 are for arcsin() and arccos() functions; x, h(z,y) / y, h(x,z) / z, h(x,y) / h(z,y), x / h(x,z), y / h(x,y), z
// Those are used in familiar "Mandelbulbs" to evaluate the z angle.
// 12 to 17 are new kind of functions; x, u(z,y) / y, u(x,z) / z, u(x,y) / u(z,y), x / u(x,z), y / u(x,y), z
// Use those functions to get funny "squarry" bulbs.
// 18 to 23 are new kind of functions; x, d(z,y) / y, d(x,z) / z, d(x,y) / d(z,y), x / d(x,z), y / d(x,y), z
// Don't ask me what happens when you use those functions, try by yourself!
// DO NOT USE OTHER VALUES or you will fall in an intentional bug. (reserved for future use)
//
// - recipe -
// We have three recipes implemeted;
// 0 = NORMAL.
// 1 = COSINE.
// 2 = REVERSED.
//
// See http://www.fractalforums.com/theory/summary-of-3d-mandelbrot-set-formulas/ for technical info. (thank you!)
//
// Implemented by Luca G.N. 2011

#group _GenCWarp
// C Rotation X
uniform float C_Rotation_X; slider[-180,0,180]
// C Rotation Y
uniform float C_Rotation_Y; slider[-180,0,180]
// C Rotation Z
uniform float C_Rotation_Z; slider[-180,0,180]
// Theta-AnglePow
uniform float Theta_AnglePow; slider[-16,8,16]
// Phi-AnglePow
uniform float Phi_AnglePow; slider[-16,8,16]
// Th(args 0-23)
uniform int Th_args_0_23; slider[0,2,10]
// Ph(args 0-23)
uniform int Ph_args_0_23; slider[0,8,16]
// Recipe 0-2
uniform int Recipe_0_2; slider[0,0,10]
// Strength (0 to 1)
uniform float Strength_0_to_1; slider[-2,1,2]
// Xyz-Strength (0 to 1)
uniform float Xyz_Strength_0_to_1; slider[-2,0,2]
#group default

mat3 mb3d_gencwarp_m0;

void mb3d_gencwarp_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 1.0 - Strength_0_to_1;
	bool t2 = Recipe_0_2 == 0;
	bool t3 = Th_args_0_23 == 0;
	bool t4 = Th_args_0_23 == 1;
	bool t5 = t3 || t4;
	bool t6 = !t3 && !t4;
	bool t7 = Th_args_0_23 == 2;
	bool t8 = t5 || (t6 && t7);
	bool t9 = t6 && !t7;
	bool t10 = Th_args_0_23 == 3;
	bool t11 = t9 && t10;
	bool t12 = t8 || t11;
	bool t13 = t9 && !t10;
	bool t14 = Th_args_0_23 == 4;
	bool t15 = t12 || (t13 && t14);
	bool t16 = t13 && !t14;
	bool t17 = Th_args_0_23 == 5;
	bool t18 = t16 && t17;
	bool t19 = t15 || t18;
	bool t20 = t16 && !t17;
	bool t21 = Th_args_0_23 == 6;
	bool t22 = t20 && t21;
	bool t23 = t19 || t22;
	bool t24 = t20 && !t21;
	bool t25 = Th_args_0_23 == 7;
	bool t26 = t24 && t25;
	bool t27 = t23 || t26;
	bool t28 = t24 && !t25;
	bool t29 = Th_args_0_23 == 8;
	bool t30 = t28 && t29;
	bool t31 = t27 || t30;
	bool t32 = t28 && !t29;
	bool t33 = Th_args_0_23 == 9;
	bool t34 = t32 && t33;
	bool t35 = t31 || t34;
	bool t36 = t32 && !t33;
	bool t37 = Th_args_0_23 == 10;
	bool t38 = t36 && t37;
	bool t39 = t35 || t38;
	bool t40 = t36 && !t37;
	bool t41 = Th_args_0_23 == 11;
	bool t42 = t40 && t41;
	bool t43 = t39 || t42;
	bool t44 = t40 && !t41;
	bool t45 = Th_args_0_23 == 12;
	bool t46 = t44 && t45;
	bool t47 = t43 || t46;
	bool t48 = t44 && !t45;
	bool t49 = Th_args_0_23 == 13;
	bool t50 = t48 && t49;
	bool t51 = t47 || t50;
	bool t52 = t48 && !t49;
	bool t53 = Th_args_0_23 == 14;
	bool t54 = t52 && t53;
	bool t55 = t51 || t54;
	bool t56 = t52 && !t53;
	bool t57 = Th_args_0_23 == 15;
	bool t58 = t56 && t57;
	bool t59 = t55 || t58;
	bool t60 = t56 && !t57;
	bool t61 = Th_args_0_23 == 16;
	bool t62 = t60 && t61;
	bool t63 = t59 || t62;
	bool t64 = t60 && !t61;
	bool t65 = Th_args_0_23 == 17;
	bool t66 = t64 && t65;
	bool t67 = t63 || t66;
	bool t68 = t64 && !t65;
	bool t69 = Th_args_0_23 == 18;
	bool t70 = t68 && t69;
	bool t71 = t67 || t70;
	bool t72 = t68 && !t69;
	bool t73 = Th_args_0_23 == 19;
	bool t74 = t72 && t73;
	bool t75 = t71 || t74;
	bool t76 = t72 && !t73;
	bool t77 = Th_args_0_23 == 20;
	bool t78 = t76 && t77;
	bool t79 = t75 || t78;
	bool t80 = t76 && !t77;
	bool t81 = Th_args_0_23 == 21;
	bool t82 = t80 && t81;
	bool t83 = t79 || t82;
	bool t84 = t80 && !t81;
	bool t85 = Th_args_0_23 == 22;
	bool t86 = t83 || (t84 && t85);
	bool t87 = t86 || (t84 && !t85 && Th_args_0_23 == 23);
	float t88 = it.J1 * mb3d_gencwarp_m0[0][0] + it.J2 * mb3d_gencwarp_m0[0][1] + it.J3 * mb3d_gencwarp_m0[0][2];
	float t89 = it.J1 * mb3d_gencwarp_m0[1][0] + it.J2 * mb3d_gencwarp_m0[1][1] + it.J3 * mb3d_gencwarp_m0[1][2];
	float t90 = it.J1 * mb3d_gencwarp_m0[2][0] + it.J2 * mb3d_gencwarp_m0[2][1] + it.J3 * mb3d_gencwarp_m0[2][2];
	float t91 = t89 * t89;
	float t92 = t90 * t90;
	float t93 = t91 + t92;
	float t94 = sqrt(t93);
	float t95 = t88 * t88;
	float t96 = sqrt(t95 + t92);
	float t97 = sqrt(t91 + t95);
	float t98 = abs(t90) < abs(t89) ? abs(t89) : abs(t90);
	float t99 = abs(t90) < abs(t88) ? abs(t88) : abs(t90);
	float t100 = abs(t89) < abs(t88) ? abs(t88) : abs(t89);
	float t101 = t59 ? (t51 ? (t43 ? (t35 ? (t27 ? (t19 ? (t12 ? (t5 ? t88 : t89) : t90) : t22 ? t88 : t89) : t30 ? t90 : t94) : t38 ? t96 : t97) : t46 ? t88 : t89) : t54 ? t90 : t98) : t62 ? t99 : t100;
	float t102 = sqrt(t95 + t91);
	float t103 = abs(t88) < abs(t89) ? abs(t89) : abs(t88);
	float t104 = t47 ? (t39 ? (t31 ? (t23 ? (t15 ? (t8 ? (t3 ? t89 : t4 ? t90 : t88) : t11 ? t90 : t88) : t18 ? t89 : t94) : t26 ? t96 : t102) : t34 ? t88 : t89) : t42 ? t90 : t98) : t50 ? t99 : t103;
	float t105 = t86 ? (t79 ? (t71 ? (t63 ? (t55 ? t104 : t58 ? t88 : t89) : t66 ? t90 : abs(t89)) : t74 ? abs(t88) : abs(t89)) : t82 ? t88 : t89) : t90;
	float t106 = atan(t83 ? (t75 ? (t67 ? t101 : t70 ? t88 : t89) : t78 ? t90 : abs(t89)) : abs(t88), t105) * Theta_AnglePow;
	float t107 = t87 ? cos(t106) : M3_NAN;
	bool t108 = Ph_args_0_23 == 0;
	bool t109 = Ph_args_0_23 == 1;
	bool t110 = t108 || t109;
	bool t111 = !t108 && !t109;
	bool t112 = Ph_args_0_23 == 2;
	bool t113 = t110 || (t111 && t112);
	bool t114 = t111 && !t112;
	bool t115 = Ph_args_0_23 == 3;
	bool t116 = t114 && t115;
	bool t117 = t113 || t116;
	bool t118 = t114 && !t115;
	bool t119 = Ph_args_0_23 == 4;
	bool t120 = t117 || (t118 && t119);
	bool t121 = t118 && !t119;
	bool t122 = Ph_args_0_23 == 5;
	bool t123 = t121 && t122;
	bool t124 = t120 || t123;
	bool t125 = t121 && !t122;
	bool t126 = Ph_args_0_23 == 6;
	bool t127 = t125 && t126;
	bool t128 = t124 || t127;
	bool t129 = t125 && !t126;
	bool t130 = Ph_args_0_23 == 7;
	bool t131 = t129 && t130;
	bool t132 = t128 || t131;
	bool t133 = t129 && !t130;
	bool t134 = Ph_args_0_23 == 8;
	bool t135 = t133 && t134;
	bool t136 = t132 || t135;
	bool t137 = t133 && !t134;
	bool t138 = Ph_args_0_23 == 9;
	bool t139 = t137 && t138;
	bool t140 = t136 || t139;
	bool t141 = t137 && !t138;
	bool t142 = Ph_args_0_23 == 10;
	bool t143 = t141 && t142;
	bool t144 = t140 || t143;
	bool t145 = t141 && !t142;
	bool t146 = Ph_args_0_23 == 11;
	bool t147 = t145 && t146;
	bool t148 = t144 || t147;
	bool t149 = t145 && !t146;
	bool t150 = Ph_args_0_23 == 12;
	bool t151 = t149 && t150;
	bool t152 = t148 || t151;
	bool t153 = t149 && !t150;
	bool t154 = Ph_args_0_23 == 13;
	bool t155 = t153 && t154;
	bool t156 = t152 || t155;
	bool t157 = t153 && !t154;
	bool t158 = Ph_args_0_23 == 14;
	bool t159 = t157 && t158;
	bool t160 = t156 || t159;
	bool t161 = t157 && !t158;
	bool t162 = Ph_args_0_23 == 15;
	bool t163 = t161 && t162;
	bool t164 = t160 || t163;
	bool t165 = t161 && !t162;
	bool t166 = Ph_args_0_23 == 16;
	bool t167 = t165 && t166;
	bool t168 = t164 || t167;
	bool t169 = t165 && !t166;
	bool t170 = Ph_args_0_23 == 17;
	bool t171 = t169 && t170;
	bool t172 = t168 || t171;
	bool t173 = t169 && !t170;
	bool t174 = Ph_args_0_23 == 18;
	bool t175 = t173 && t174;
	bool t176 = t172 || t175;
	bool t177 = t173 && !t174;
	bool t178 = Ph_args_0_23 == 19;
	bool t179 = t177 && t178;
	bool t180 = t176 || t179;
	bool t181 = t177 && !t178;
	bool t182 = Ph_args_0_23 == 20;
	bool t183 = t181 && t182;
	bool t184 = t180 || t183;
	bool t185 = t181 && !t182;
	bool t186 = Ph_args_0_23 == 21;
	bool t187 = t185 && t186;
	bool t188 = t184 || t187;
	bool t189 = t185 && !t186;
	bool t190 = Ph_args_0_23 == 22;
	bool t191 = t188 || (t189 && t190);
	bool t192 = t191 || (t189 && !t190 && Ph_args_0_23 == 23);
	float t193 = t164 ? (t156 ? (t148 ? (t140 ? (t132 ? (t124 ? (t117 ? (t110 ? t88 : t89) : t90) : t127 ? t88 : t89) : t135 ? t90 : t94) : t143 ? t96 : t97) : t151 ? t88 : t89) : t159 ? t90 : t98) : t167 ? t99 : t100;
	float t194 = t152 ? (t144 ? (t136 ? (t128 ? (t120 ? (t113 ? (t108 ? t89 : t109 ? t90 : t88) : t116 ? t90 : t88) : t123 ? t89 : t94) : t131 ? t96 : t102) : t139 ? t88 : t89) : t147 ? t90 : t98) : t155 ? t99 : t103;
	float t195 = t191 ? (t184 ? (t176 ? (t168 ? (t160 ? t194 : t163 ? t88 : t89) : t171 ? t90 : abs(t89)) : t179 ? abs(t88) : abs(t89)) : t187 ? t88 : t89) : t90;
	float t196 = atan(t188 ? (t180 ? (t172 ? t193 : t175 ? t88 : t89) : t183 ? t90 : abs(t89)) : abs(t88), t195) * Phi_AnglePow;
	float t197 = t192 ? cos(t196) : M3_NAN;
	float t198 = sqrt(t95 + t93);
	float t199 = t107 * t197 * t198;
	bool t200 = Recipe_0_2 == 1;
	float t201 = t192 ? sin(t196) : M3_NAN;
	float t202 = t107 * t201 * t198;
	float t203 = 1.0 - Xyz_Strength_0_to_1;
	float t204 = t87 ? sin(t106) : M3_NAN;
	it.J1 = x * Xyz_Strength_0_to_1 + (it.J1 * t1 + (t2 ? t199 : t200 ? t202 : t199) * Strength_0_to_1) * t203;
	it.J2 = y * Xyz_Strength_0_to_1 + (it.J2 * t1 + (t2 ? t204 * t197 * t198 : t200 ? t204 * t201 * t198 : t204 * t198) * Strength_0_to_1) * t203;
	it.J3 = z * Xyz_Strength_0_to_1 + (it.J3 * t1 + (t2 ? t201 * t198 : t200 ? t197 * t198 : t202) * Strength_0_to_1) * t203;
}

void mb3d_gencwarp_prepare() {
	mb3d_gencwarp_m0 = m3_rot3(C_Rotation_X, C_Rotation_Y, C_Rotation_Z);
}
