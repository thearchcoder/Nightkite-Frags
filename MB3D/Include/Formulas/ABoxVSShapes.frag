#donotrun
// ABoxVSShapes
// M3Formulas/ABoxVSShapes.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=4, DESCALE=.2, DEOPTION=11, RSTOP=1024, SIPOWER=2
// Parameters
//   Double    Scale             default 2
//   Boxscale  Min R             default 0.5
//   Double    Fold              default 1
//   Double    Scale vary        default 0
//   Integer   Shape mode        default 1
//   Double    Shape modifier 1  default 1.5
//   Double    Shape modifier 2  default 0.666
// Constants: double const0 = 3, double const1 = 0.1, double const2 = 0.15
// Pops an empty x87 stack. Harmless on the CPU.
// Reads an empty x87 register. The CPU gives NaN there.
// Writes an empty x87 register
//
// Same as normal ABox Vary Scale but "r" is replaced by another expression,
// to get new effects instead of a normal sphere inversion; the final
// look is completely different.
// Change the modifiers when shapes look weird.
//
// Shape mode=1 -> Torus
// Mod1 = Radius of the torus (big), Mod2 = Radius of the circle section
// Mod1 = 0 and Mod2 = 1 is the normal ABoxVaryScale (lol)
// Shape mode=2 -> Cylinder A
// Mod1 = Cut limit, Mod2 = Pendence
// Shape mode=3 -> Cylinder B
// It's similar to the precedent, but not identical at all...
// Shape mode=4 -> Cone A
// It's similar to the precedent (cut limit, pendence)
// but with conic look instead of cylindric.
// Warning, it is a discontinue formula.
// Use mod1=1e90 to remove all discontinuities
// Else just choose a low raystep/stepwidth (it renders fine)
// Shape mode=5 -> Cone B
// Nothing special to say, another variation!
// Shape mode=12 -> Cone C (single sided)
// A new, simplified formula with an alternate definition of distance
// Shape mode=13 -> Paraboloid
// Similar as above
// Shape mode=6 -> Squarry pyramid A
// Shape mode=7 -> Squarry pyramid B
// These variations are "extreme"... They have very strange
// sharpy looks, far from the usual ABox. Mods have the usual meaning.
// They share the discontinuity problem with the cone.
// Shape mode=8 -> Lemniscate of Gerono (*)
// A quartic solid.
// Mod1 = Separation between "poles", Mod2 = Size
// Shape mode=9 -> Pseudo-cube (* but generalized)
// A cube with smoothed edges, but not only!...
// Try neg modifiers to get funky effects (like .7 , -1 )
// Shape mode=10 -> Pseudo-cube 2
// A cube with smoothed edges.
// Mod1 = Correction (use low values), Mod2 = Size
// Shape mode=11 -> Pseudo-octahedron (* but modified)
// A solid that rensembles to a octahedron.
// Shape mode=14 -> BiCylinder
// The intersection of two orthogonal cylinders.
// Shape mode=15 -> Roundy Cylinder
// Finite cylinder that "ends" with spheric caps.
// Too big values for mod1 can generate (ininfluent) discontinuities
// Shape mode=16 -> Spheric Tetra
// The intersection of four spheres, each one is on the vertex
// of a tetrahedron. Too bad if you choose random mod values
// it does not work. Big values for mod1 require (very!) small
// values for mod2 (else you intersect non-overlapping spheres...)
// This shape has a different symmetry type, with interesting effects
// Shape mode=17 -> Bisphere
// Another odd shape
// Shape mode=any other value -> ERROR!
//
// ------ rev 19 oct 11 ------ LUCAGN
//
// Formula;
// Big thanks to Aexion for the inspiration on this.
// And thanks to http://paulbourke.net/geometry/
// and to http://www-sop.inria.fr/galaad/surface/ for the shapes that i flagged as (*) !!!
//
// * Torus
// Simply replace r with the expression of x' of _totorical2,
// using mod1 as R and mod2 as a global multiplier.
// * Cylinders
// Let's find z';
// If abs(z) > mod1 {z'=0} else {z'=sqr(mod1-z)}
// Uses mod2*(x*x+y*y) or z'*z' as the radius.
// A picks the biggest value and B the smallest. Both modes are great!
// * Cones (have some discontinuities when mod1 is low)
// See this algorithm;
//
// If abs(z) > mod1 {z'=1} else {z'=(mod1-z)}
// rho = mod2*(x*x+y*y)
// If rho < z' {r=rho/z'} else {r=rho} // Cone B has If rho > z' {r=rho/z'} ...
// * Cone C
// r = (min(-m1*z + sqrt(x*x+y*y), 0)*m2)^2
// * paraboloid
// r = (min(-z, 1)*m1 + (x*x+y*y))*m2
// * Squarry P. (have some discontinuities when mod1 is low)
// See this algorithm;
//
// If abs(z) > mod1 {z'=1} else {z'=(mod1-z)}
// rho = max(x*x,y*y)
// If rho < z' {r=rho/z'} else {r=rho} // SqP B has If rho > z' {r=rho/z'} ...
// * Octahedron
// (xx=x*x, xy = x*y and so on)
// r=.1*(3*xyz+(xyz)^2+m1*(xxyy+xxzz+yyzz)+m1^2*(xx+yy+zz)+m2)
// * Magnolia
// (xx=x*x, xy = x*y and so on. Plus xx' = x*abs(x), yy' = y*abs(y), zz' = z*abs(z))
// r=.15*(3*xyz+(xyz)^2+m1^2*(xxyy+xxzz+yyzz)+m1*(xx'+yy'+zz')+m2)
// * Lemniscate
// This shape were suggested directly by Aexion! Thanks a lot
// r=((x*x - mod1)*x*x + y*y + z*z) * mod2
// * Pseudocube (from http://www-sop.inria.fr thanks a lot)
// r=(x*x*x*x+y*y*y*y+z*z*z*z)+m2*(x*x+y*y+z*z)+m1
// * Pseudocube2
// r=m2*(x*x*x*x+y*y*y*y+z*z*z*z)+m1
// * Bisphere
// r=m2*((2*x*x+y*y+z*z)/abs(4*x))^2+m1

#group ABoxVSShapes
// Scale
uniform float Scale; slider[-4,2,4]
// Min R
uniform float Min_R; slider[-2,0.5,2]
// Fold
uniform float Fold; slider[-2,1,2]
// Scale vary
uniform float Scale_vary; slider[-2,0,2]
// Shape mode
uniform int Shape_mode; slider[0,1,10]
// Shape modifier 1
uniform float Shape_modifier_1; slider[-3,1.5,3]
// Shape modifier 2
uniform float Shape_modifier_2; slider[-2,0.666,2]
#group default

float mb3d_aboxvsshapes_p_Scale_div_sqr_Min_R;
float mb3d_aboxvsshapes_p_sqr_Min_R;

void mb3d_aboxvsshapes_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Shape_mode == 1;
	bool t2 = Shape_mode == 2;
	bool t3 = !t1 && t2;
	float t4 = Fold + Fold;
	float t5 = Fold <= x ? t4 - x : -Fold <= x ? x : -x - t4;
	bool t6 = abs(t5) <= Shape_modifier_1;
	bool t7 = t3 && t6;
	float t8 = Shape_modifier_1 - abs(t5);
	float t9 = t8 * t8;
	float t10 = Fold <= z ? t4 - z : -Fold <= z ? z : -z - t4;
	float t11 = t10 * t10;
	float t12 = Fold <= y ? t4 - y : -Fold <= y ? y : -y - t4;
	float t13 = t12 * t12;
	float t14 = t11 + t13;
	float t15 = t14 * Shape_modifier_2;
	bool t16 = t9 <= t15;
	bool t17 = t7 && !t16;
	bool t18 = t1 || t17 || (t7 && t16);
	bool t19 = t3 && !t6;
	bool t20 = t15 >= 0.0;
	bool t21 = t19 && !t20;
	bool t22 = t18 || t21 || (t19 && t20);
	bool t23 = !t1 && !t2;
	bool t24 = Shape_mode == 3;
	bool t25 = t23 && t24;
	bool t26 = t25 && t6;
	bool t27 = t26 && t16;
	bool t28 = t22 || t27 || (t26 && !t16);
	bool t29 = t25 && !t6;
	bool t30 = t29 && t20;
	bool t31 = t28 || t30 || (t29 && !t20);
	bool t32 = t23 && !t24;
	bool t33 = Shape_mode == 4;
	bool t34 = t32 && t33;
	bool t35 = t34 && t6;
	bool t36 = t15 <= t8;
	bool t37 = t35 && !t36;
	bool t38 = t31 || t37 || (t35 && t36);
	bool t39 = t34 && !t6;
	bool t40 = t15 <= 1.0;
	bool t41 = t38 || (t39 && !t40) || (t39 && t40);
	bool t42 = t32 && !t33;
	bool t43 = Shape_mode == 5;
	bool t44 = t42 && t43;
	bool t45 = t44 && t6;
	bool t46 = t45 && t36;
	bool t47 = t41 || t46 || (t45 && !t36);
	bool t48 = t44 && !t6;
	bool t49 = t47 || (t48 && t40) || (t48 && !t40);
	bool t50 = t42 && !t43;
	bool t51 = Shape_mode == 6;
	bool t52 = t50 && t51;
	float t53 = t5 * t5;
	bool t54 = t53 <= Shape_modifier_1;
	bool t55 = t52 && t54;
	float t56 = (t11 <= t13 ? t13 : t11) * Shape_modifier_2;
	float t57 = Shape_modifier_1 - t53;
	bool t58 = t56 <= t57;
	bool t59 = t55 && !t58;
	bool t60 = t49 || t59 || (t55 && t58);
	bool t61 = t52 && !t54;
	bool t62 = t56 <= 1.0;
	bool t63 = t60 || (t61 && !t62) || (t61 && t62);
	bool t64 = t50 && !t51;
	bool t65 = Shape_mode == 7;
	bool t66 = t64 && t65;
	bool t67 = t66 && t54;
	bool t68 = t67 && t58;
	bool t69 = t63 || t68 || (t67 && !t58);
	bool t70 = t66 && !t54;
	bool t71 = t69 || (t70 && t62) || (t70 && !t62);
	bool t72 = t64 && !t65;
	bool t73 = Shape_mode == 8;
	bool t74 = t72 && t73;
	bool t75 = t72 && !t73;
	bool t76 = Shape_mode == 10;
	bool t77 = t71 || t74 || (t75 && t76);
	bool t78 = t75 && !t76;
	bool t79 = Shape_mode == 11;
	bool t80 = t78 && t79;
	bool t81 = t78 && !t79;
	bool t82 = Shape_mode == 9;
	bool t83 = t77 || t80 || (t81 && t82);
	bool t84 = t81 && !t82;
	bool t85 = Shape_mode == 12;
	bool t86 = t84 && t85;
	bool t87 = t84 && !t85;
	bool t88 = Shape_mode == 13;
	bool t89 = t83 || t86 || (t87 && t88);
	bool t90 = t87 && !t88;
	bool t91 = Shape_mode == 14;
	bool t92 = t90 && t91;
	float t93 = t53 * Shape_modifier_1;
	float t94 = t93 + t13;
	float t95 = t93 + t11;
	bool t96 = t94 <= t95;
	bool t97 = t92 && !t96;
	float t98 = sqrt(t14);
	float t99 = t98 - Shape_modifier_1;
	float t100 = t15 / t8;
	float t101 = t38 ? (t31 ? (t28 ? (t22 ? (t18 ? (t1 ? (t99 * t99 + t53) * Shape_modifier_2 : t17 ? t9 : t15) : t21 ? 0.0 : t15) : t27 ? t9 : t15) : t30 ? 0.0 : t15) : t37 ? t15 : t100) : t15;
	float t102 = t56 / t57;
	float t103 = t69 ? (t63 ? (t60 ? (t49 ? (t47 ? (t41 ? t101 : t46 ? t15 : t100) : t15) : t59 ? t56 : t102) : t56) : t68 ? t56 : t102) : t56;
	float t104 = t53 * t53 + t13 * t13 + t11 * t11;
	float t105 = t71 ? t103 : t74 ? (t53 * (t53 - Shape_modifier_1) + t14) * Shape_modifier_2 : t104 * Shape_modifier_2 - Shape_modifier_1;
	float t106 = t53 * t13;
	float t107 = t53 + t13 + t11;
	float t108 = 3.0 * (t5 * t12 * t10) + t106 * t11 + (t106 + t53 * t11 + t11 * t13) * Shape_modifier_1 + t107 * Shape_modifier_1 * Shape_modifier_1;
	float t109 = -t5 * Shape_modifier_1 + t98 * Shape_modifier_2;
	float t110 = t109 <= 0.0 ? 0.0 : t109;
	float t111 = t86 ? t110 * t110 : ((-t5 <= 1.0 ? -t5 : 1.0) * Shape_modifier_1 + t14) * Shape_modifier_2;
	float t112 = t89 ? (t83 ? (t77 ? t105 : t80 ? 0.1 * (t108 + Shape_modifier_2) : t107 * Shape_modifier_2 + t104 + Shape_modifier_1) : t111) : t97 ? t94 * Shape_modifier_2 : t95 * Shape_modifier_2;
	bool t113 = mb3d_aboxvsshapes_p_sqr_Min_R <= t112;
	bool t114 = t112 <= 1.0;
	bool t115 = (t89 || t97 || (t92 && t96)) && (!t113 || t114 || (t113 && !t114));
	bool t116 = t90 && !t91;
	bool t117 = Shape_mode == 15;
	float t118 = abs(t5) - Shape_modifier_1;
	float t119 = t15 + (Shape_modifier_1 <= abs(t5) ? t118 * t118 : 0.0);
	bool t120 = mb3d_aboxvsshapes_p_sqr_Min_R <= t119;
	bool t121 = t119 <= 1.0;
	bool t122 = t116 && t117 && (!t120 || t121 || (t120 && !t121));
	bool t123 = t116 && !t117;
	bool t124 = Shape_mode == 16;
	float t125 = t12 - Shape_modifier_1;
	float t126 = t125 * t125;
	float t127 = t5 - Shape_modifier_1;
	float t128 = t127 * t127;
	float t129 = t11 + t126 + t128;
	float t130 = t10 - Shape_modifier_1;
	float t131 = t130 * t130;
	float t132 = t131 + t13 + t128;
	float t133 = t129 <= t132 ? t132 : t129;
	float t134 = t131 + t126 + t53;
	float t135 = t133 <= t134 ? t134 : t133;
	float t136 = t10 + Shape_modifier_1;
	float t137 = t12 + Shape_modifier_1;
	float t138 = t5 + Shape_modifier_1;
	float t139 = t136 * t136 + t137 * t137 + t138 * t138;
	float t140 = (t135 <= t139 ? t139 : t135) * Shape_modifier_2;
	bool t141 = mb3d_aboxvsshapes_p_sqr_Min_R <= t140;
	bool t142 = t140 <= 1.0;
	bool t143 = t115 || t122 || (t123 && t124 && (!t141 || t142 || (t141 && !t142)));
	bool t144 = it.bFirstIt <= 0;
	float t145 = t144 ? Scale : it.VaryScale;
	float t146 = t145 + (abs(t145) - 1.0) * Scale_vary;
	float t147 = t113 ? (t114 ? t146 / t112 : t146) : mb3d_aboxvsshapes_p_Scale_div_sqr_Min_R;
	float t148 = t120 ? (t121 ? t146 / t119 : t146) : mb3d_aboxvsshapes_p_Scale_div_sqr_Min_R;
	float t149 = t141 ? (t142 ? t146 / t140 : t146) : mb3d_aboxvsshapes_p_Scale_div_sqr_Min_R;
	float t150 = abs(t5) + abs(t5);
	float t151 = (t53 + t53 + t13 + t11) / (t150 + t150);
	float t152 = t151 * t151 * Shape_modifier_2 + Shape_modifier_1;
	bool t153 = mb3d_aboxvsshapes_p_sqr_Min_R <= t152;
	bool t154 = t152 <= 1.0;
	bool t155 = t123 && !t124 && Shape_mode == 17 && (!t153 || t154 || (t153 && !t154));
	float t156 = t153 ? (t154 ? t146 / t152 : t146) : mb3d_aboxvsshapes_p_Scale_div_sqr_Min_R;
	float t157 = mb3d_aboxvsshapes_p_sqr_Min_R <= t10 ? (t10 <= 1.0 ? t146 / t10 : t146) : mb3d_aboxvsshapes_p_Scale_div_sqr_Min_R;
	x = t143 ? (t115 ? t5 * t147 + it.J1 : t122 ? t5 * t148 + it.J1 : t5 * t149 + it.J1) : t155 ? t5 * t156 + it.J1 : M3_NAN;
	y = t143 ? (t115 ? t12 * t147 + it.J2 : t122 ? t12 * t148 + it.J2 : t12 * t149 + it.J2) : t155 ? t12 * t156 + it.J2 : t5 * t157 + it.J2;
	z = t143 ? (t115 ? t10 * t147 + it.J3 : t122 ? t10 * t148 + it.J3 : t10 * t149 + it.J3) : t155 ? t10 * t156 + it.J3 : t12 * t157 + it.J3;
	w = t143 ? (t115 ? w * t147 : t122 ? w * t148 : w * t149) : t155 ? w * t156 : w * t157;
	it.VaryScale = t146;
	it.bFirstIt = !t144 ? it.bFirstIt : it.bFirstIt + 1;
}

void mb3d_aboxvsshapes_prepare() {
	mb3d_aboxvsshapes_p_Scale_div_sqr_Min_R = Scale / m3_sqr(max(1e-18, Min_R));
	mb3d_aboxvsshapes_p_sqr_Min_R = m3_sqr(max(1e-18, Min_R));
}
