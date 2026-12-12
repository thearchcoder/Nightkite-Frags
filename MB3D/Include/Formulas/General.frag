#donotrun
// General
// M3Formulas/General.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double   Power          default 8
//   Double   z-AnglePow     default 8
//   Double   z-Mul          default -1
//   Integer  Th(args 0-23)  default 2
//   Integer  Th(tweak 0-3)  default 0
//   Integer  Ph(args 0-23)  default 8
//   Integer  Ph(tweak 0-3)  default 0
//   Integer  abs(x)         default 0
//   Integer  abs(y)         default 0
//   Integer  abs(z)         default 0
//   Integer  Recipe 0-2     default 0
// Constants: double const0 = 1.570796
// Pops an empty x87 stack. Harmless on the CPU.
// Reads an empty x87 register. The CPU gives NaN there.
// Writes an empty x87 register
//
// Description:
// With this you can obtain "almost" every imaginable bulb formula.
// The principle is simple; you can choose which angles to use, and do other tweaking.
// The function used is atan2() but any inverse trig function can be obtained from it.
//
// Here a "reference" of the meaning of some symbols.
//
// - args -
// In this section h(a,b) is C/C++ hypot() function and matches normal Euclidean metric.
// u(a,b) returns the greater value between abs(a), abs(b). It is a different metric, used in some IFS fractals like Mengers.
// d(a,b) returns the lesser value between abs(a), abs(b). Another metric...
//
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
// - tweaks -
// You have no tweak active when tweak = 0.
// You have ATAN active when tweak = 1.
// You have XENO active when tweak = 2.
// You have ATAN and XENO active when tweak = 2.
// DO NOT USE OTHER VALUES.
//
// ATAN is useful to get a different look, less symmetric. Can't exactly explain this, but works.
// XENO does a folding on the angle forcing it to be in the range -pi/2 ... +pi/2. The effect is similar to abs() function,
// but in reality it is NOT the same. In fact you can use XENO + abs() and still see a difference.
// See this post; http://www.fractalforums.com/index.php?topic=742.msg8288#msg8288 (thank you!)
//
// - abs -
// This is executed before anything else, and makes abs() of the chosen axis on request, use a nonzero value to make cool variations.
// SPECIAL abs mode; use -1 to add the absolute value of c (not plain c) on request. (Forces symmetrical mandels)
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
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group General
// Power
uniform float Power; slider[-16,8,16]
// z-AnglePow
uniform float z_AnglePow; slider[-16,8,16]
// z-Mul
uniform float z_Mul; slider[-2,-1,2]
// Th(args 0-23)
uniform int Th_args_0_23; slider[0,2,10]
// Th(tweak 0-3)
uniform int Th_tweak_0_3; slider[0,0,10]
// Ph(args 0-23)
uniform int Ph_args_0_23; slider[0,8,16]
// Ph(tweak 0-3)
uniform int Ph_tweak_0_3; slider[0,0,10]
// abs(x)
uniform int abs_x; slider[0,0,10]
// abs(y)
uniform int abs_y; slider[0,0,10]
// abs(z)
uniform int abs_z; slider[0,0,10]
// Recipe 0-2
uniform int Recipe_0_2; slider[0,0,10]
#group default

void mb3d_general_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Recipe_0_2 == 0;
	bool t2 = Th_args_0_23 == 0;
	bool t3 = Th_args_0_23 == 1;
	bool t4 = t2 || t3;
	bool t5 = !t2 && !t3;
	bool t6 = Th_args_0_23 == 2;
	bool t7 = t4 || (t5 && t6);
	bool t8 = t5 && !t6;
	bool t9 = Th_args_0_23 == 3;
	bool t10 = t8 && t9;
	bool t11 = t7 || t10;
	bool t12 = t8 && !t9;
	bool t13 = Th_args_0_23 == 4;
	bool t14 = t11 || (t12 && t13);
	bool t15 = t12 && !t13;
	bool t16 = Th_args_0_23 == 5;
	bool t17 = t15 && t16;
	bool t18 = t14 || t17;
	bool t19 = t15 && !t16;
	bool t20 = Th_args_0_23 == 6;
	bool t21 = t19 && t20;
	bool t22 = t18 || t21;
	bool t23 = t19 && !t20;
	bool t24 = Th_args_0_23 == 7;
	bool t25 = t23 && t24;
	bool t26 = t22 || t25;
	bool t27 = t23 && !t24;
	bool t28 = Th_args_0_23 == 8;
	bool t29 = t27 && t28;
	bool t30 = t26 || t29;
	bool t31 = t27 && !t28;
	bool t32 = Th_args_0_23 == 9;
	bool t33 = t31 && t32;
	bool t34 = t30 || t33;
	bool t35 = t31 && !t32;
	bool t36 = Th_args_0_23 == 10;
	bool t37 = t35 && t36;
	bool t38 = t34 || t37;
	bool t39 = t35 && !t36;
	bool t40 = Th_args_0_23 == 11;
	bool t41 = t39 && t40;
	bool t42 = t38 || t41;
	bool t43 = t39 && !t40;
	bool t44 = Th_args_0_23 == 12;
	bool t45 = t43 && t44;
	bool t46 = t42 || t45;
	bool t47 = t43 && !t44;
	bool t48 = Th_args_0_23 == 13;
	bool t49 = t47 && t48;
	bool t50 = t46 || t49;
	bool t51 = t47 && !t48;
	bool t52 = Th_args_0_23 == 14;
	bool t53 = t51 && t52;
	bool t54 = t50 || t53;
	bool t55 = t51 && !t52;
	bool t56 = Th_args_0_23 == 15;
	bool t57 = t55 && t56;
	bool t58 = t54 || t57;
	bool t59 = t55 && !t56;
	bool t60 = Th_args_0_23 == 16;
	bool t61 = t59 && t60;
	bool t62 = t58 || t61;
	bool t63 = t59 && !t60;
	bool t64 = Th_args_0_23 == 17;
	bool t65 = t63 && t64;
	bool t66 = t62 || t65;
	bool t67 = t63 && !t64;
	bool t68 = Th_args_0_23 == 18;
	bool t69 = t67 && t68;
	bool t70 = t66 || t69;
	bool t71 = t67 && !t68;
	bool t72 = Th_args_0_23 == 19;
	bool t73 = t71 && t72;
	bool t74 = t70 || t73;
	bool t75 = t71 && !t72;
	bool t76 = Th_args_0_23 == 20;
	bool t77 = t75 && t76;
	bool t78 = t74 || t77;
	bool t79 = t75 && !t76;
	bool t80 = Th_args_0_23 == 21;
	bool t81 = t79 && t80;
	bool t82 = t78 || t81;
	bool t83 = t79 && !t80;
	bool t84 = Th_args_0_23 == 22;
	bool t85 = t83 && t84;
	bool t86 = t82 || t85;
	bool t87 = Th_tweak_0_3 == 1;
	bool t88 = Th_tweak_0_3 == 3;
	bool t89 = !t87 && !t88;
	bool t90 = Th_tweak_0_3 == 2;
	bool t91 = !t90 && !t88;
	bool t92 = (t86 || (t83 && !t84 && Th_args_0_23 == 23)) && (t89 || (t87 || t88)) && (t91 || (t90 || t88));
	float t93 = abs_x == 0 ? x : abs(x);
	float t94 = abs_y == 0 ? y : abs(y);
	float t95 = abs_z == 0 ? z : abs(z);
	float t96 = t95 * t95;
	float t97 = t94 * t94;
	float t98 = sqrt(t96 + t97);
	float t99 = t93 * t93;
	float t100 = sqrt(t99 + t96);
	float t101 = sqrt(t99 + t97);
	float t102 = abs(t95) < abs(t94) ? abs(t94) : abs(t95);
	float t103 = abs(t95) < abs(t93) ? abs(t93) : abs(t95);
	float t104 = abs(t93) < abs(t94) ? abs(t94) : abs(t93);
	float t105 = t58 ? (t50 ? (t42 ? (t34 ? (t26 ? (t18 ? (t11 ? (t4 ? t93 : t94) : t95) : t21 ? t93 : t94) : t29 ? t95 : t98) : t37 ? t100 : t101) : t45 ? t93 : t94) : t53 ? t95 : t102) : t61 ? t103 : t104;
	float t106 = t46 ? (t38 ? (t30 ? (t22 ? (t14 ? (t7 ? (t2 ? t94 : t3 ? t95 : t93) : t10 ? t95 : t93) : t17 ? t94 : t98) : t25 ? t100 : t101) : t33 ? t93 : t94) : t41 ? t95 : t102) : t49 ? t103 : t104;
	float t107 = t86 ? (t78 ? (t70 ? (t62 ? (t54 ? t106 : t57 ? t93 : t94) : t65 ? t95 : abs(t94)) : t73 ? abs(t93) : abs(t94)) : t81 ? t93 : t94) : t95;
	float t108 = atan(t82 ? (t74 ? (t66 ? t105 : t69 ? t93 : t94) : t77 ? t95 : abs(t94)) : t85 ? abs(t93) : abs(t94), t89 ? t107 : abs(t107));
	float t109 = (t91 ? t108 : t108 - (abs(t108 + 1.570796) - abs(1.570796 - t108))) * (t89 ? Power : -Power);
	float t110 = t92 ? cos(t109) : M3_NAN;
	bool t111 = Ph_args_0_23 == 0;
	bool t112 = Ph_args_0_23 == 1;
	bool t113 = t111 || t112;
	bool t114 = !t111 && !t112;
	bool t115 = Ph_args_0_23 == 2;
	bool t116 = t113 || (t114 && t115);
	bool t117 = t114 && !t115;
	bool t118 = Ph_args_0_23 == 3;
	bool t119 = t117 && t118;
	bool t120 = t116 || t119;
	bool t121 = t117 && !t118;
	bool t122 = Ph_args_0_23 == 4;
	bool t123 = t120 || (t121 && t122);
	bool t124 = t121 && !t122;
	bool t125 = Ph_args_0_23 == 5;
	bool t126 = t124 && t125;
	bool t127 = t123 || t126;
	bool t128 = t124 && !t125;
	bool t129 = Ph_args_0_23 == 6;
	bool t130 = t128 && t129;
	bool t131 = t127 || t130;
	bool t132 = t128 && !t129;
	bool t133 = Ph_args_0_23 == 7;
	bool t134 = t132 && t133;
	bool t135 = t131 || t134;
	bool t136 = t132 && !t133;
	bool t137 = Ph_args_0_23 == 8;
	bool t138 = t136 && t137;
	bool t139 = t135 || t138;
	bool t140 = t136 && !t137;
	bool t141 = Ph_args_0_23 == 9;
	bool t142 = t140 && t141;
	bool t143 = t139 || t142;
	bool t144 = t140 && !t141;
	bool t145 = Ph_args_0_23 == 10;
	bool t146 = t144 && t145;
	bool t147 = t143 || t146;
	bool t148 = t144 && !t145;
	bool t149 = Ph_args_0_23 == 11;
	bool t150 = t148 && t149;
	bool t151 = t147 || t150;
	bool t152 = t148 && !t149;
	bool t153 = Ph_args_0_23 == 12;
	bool t154 = t152 && t153;
	bool t155 = t151 || t154;
	bool t156 = t152 && !t153;
	bool t157 = Ph_args_0_23 == 13;
	bool t158 = t156 && t157;
	bool t159 = t155 || t158;
	bool t160 = t156 && !t157;
	bool t161 = Ph_args_0_23 == 14;
	bool t162 = t160 && t161;
	bool t163 = t159 || t162;
	bool t164 = t160 && !t161;
	bool t165 = Ph_args_0_23 == 15;
	bool t166 = t164 && t165;
	bool t167 = t163 || t166;
	bool t168 = t164 && !t165;
	bool t169 = Ph_args_0_23 == 16;
	bool t170 = t168 && t169;
	bool t171 = t167 || t170;
	bool t172 = t168 && !t169;
	bool t173 = Ph_args_0_23 == 17;
	bool t174 = t172 && t173;
	bool t175 = t171 || t174;
	bool t176 = t172 && !t173;
	bool t177 = Ph_args_0_23 == 18;
	bool t178 = t176 && t177;
	bool t179 = t175 || t178;
	bool t180 = t176 && !t177;
	bool t181 = Ph_args_0_23 == 19;
	bool t182 = t180 && t181;
	bool t183 = t179 || t182;
	bool t184 = t180 && !t181;
	bool t185 = Ph_args_0_23 == 20;
	bool t186 = t184 && t185;
	bool t187 = t183 || t186;
	bool t188 = t184 && !t185;
	bool t189 = Ph_args_0_23 == 21;
	bool t190 = t188 && t189;
	bool t191 = t187 || t190;
	bool t192 = t188 && !t189;
	bool t193 = Ph_args_0_23 == 22;
	bool t194 = t192 && t193;
	bool t195 = t191 || t194;
	bool t196 = Ph_tweak_0_3 == 1;
	bool t197 = Ph_tweak_0_3 == 3;
	bool t198 = !t196 && !t197;
	bool t199 = Ph_tweak_0_3 == 2;
	bool t200 = !t199 && !t197;
	bool t201 = (t195 || (t192 && !t193 && Ph_args_0_23 == 23)) && (t198 || (t196 || t197)) && (t200 || (t199 || t197));
	float t202 = t167 ? (t159 ? (t151 ? (t143 ? (t135 ? (t127 ? (t120 ? (t113 ? t93 : t94) : t95) : t130 ? t93 : t94) : t138 ? t95 : t98) : t146 ? t100 : t101) : t154 ? t93 : t94) : t162 ? t95 : t102) : t170 ? t103 : t104;
	float t203 = t155 ? (t147 ? (t139 ? (t131 ? (t123 ? (t116 ? (t111 ? t94 : t112 ? t95 : t93) : t119 ? t95 : t93) : t126 ? t94 : t98) : t134 ? t100 : t101) : t142 ? t93 : t94) : t150 ? t95 : t102) : t158 ? t103 : t104;
	float t204 = t195 ? (t187 ? (t179 ? (t171 ? (t163 ? t203 : t166 ? t93 : t94) : t174 ? t95 : abs(t94)) : t182 ? abs(t93) : abs(t94)) : t190 ? t93 : t94) : t95;
	float t205 = atan(t191 ? (t183 ? (t175 ? t202 : t178 ? t93 : t94) : t186 ? t95 : abs(t94)) : t194 ? abs(t93) : abs(t94), t198 ? t204 : abs(t204));
	float t206 = (t200 ? t205 : t205 - (abs(t205 + 1.570796) - abs(1.570796 - t205))) * (t198 ? z_AnglePow : -z_AnglePow);
	float t207 = t201 ? cos(t206) : M3_NAN;
	float t208 = Power * log2(sqrt(t99 + (t97 + t96)));
	float t209 = ((exp2(m3_mod_trunc(t208, 1.0)) - 1.0) + 1.0) * exp2(trunc(t208));
	float t210 = abs_x == -1 ? abs(it.J1) : it.J1;
	float t211 = t110 * t207 * t209 + t210;
	bool t212 = Recipe_0_2 == 1;
	float t213 = t201 ? sin(t206) : M3_NAN;
	float t214 = t92 ? sin(t109) : M3_NAN;
	float t215 = abs_y == -1 ? abs(it.J2) : it.J2;
	float t216 = abs_z == -1 ? abs(it.J3) : it.J3;
	x = t1 ? t211 : t212 ? t110 * t213 * t209 + t210 : t211;
	y = t1 ? t214 * t207 * t209 + t215 : t212 ? t214 * t213 * t209 + t215 : t214 * t209 + t215;
	z = t1 ? z_Mul * t213 * t209 + t216 : t212 ? z_Mul * t207 * t209 + t216 : z_Mul * t110 * t213 * t209 + t216;
}
