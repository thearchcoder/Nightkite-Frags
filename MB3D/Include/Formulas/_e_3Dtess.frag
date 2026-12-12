#donotrun
// _e_3Dtess
// M3Formulas/_e_3Dtess.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=1
// Parameters
//   Double   x Shift        default 0
//   Double   y Shift        default 0
//   Double   z Shift        default 0
//   Double   Outer scale    default 2
//   Double   Inner scale    default 1
//   Double   Overall scale  default 1
//   Integer  Axiom          default 0
//   Integer  MAXDEPTH       default 5
// Constants: double const0 = 0.5, double const1 = 2, double const2 = 0.25, double const3 = 0.125, double const4 = 1e-15
// Has a loop
//
// Description:
// This is a fractal non-linear tessellation in 3D (Escher's cubic tessellation).
// It's inspired by the famous Escher incision "Square limit".
// Escher's idea is much more complicate, I simplified to the essence the concept,
// removing his rotations (they were too tricky to code for me!).
// Every tile is a cube, smaller and smaller... The limit is another cube.
// It's already very complicated, due to the many rules and exceptions...
// Axiom can be a value from 0 to 3. Allow greater values is clueless, due to the strength of
// the scaling. You can change the effect acting with the scales and shifting the
// center. Use it as a pretransform only! Don't go too far with depth, or you will disturb DE
// with a "sand" of tiny objects, and the render will be slowed down.
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group _e_3Dtess
// x Shift
uniform float x_Shift; slider[-2,0,2]
// y Shift
uniform float y_Shift; slider[-2,0,2]
// z Shift
uniform float z_Shift; slider[-2,0,2]
// Outer scale
uniform float Outer_scale; slider[-4,2,4]
// Inner scale
uniform float Inner_scale; slider[-2,1,2]
// Overall scale
uniform float Overall_scale; slider[-2,1,2]
// Axiom
uniform int Axiom; slider[0,0,10]
// MAXDEPTH
uniform int MAXDEPTH; slider[0,5,10]
#group default

void mb3d_e_3dtess_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = z * Overall_scale + z_Shift;
	float t2 = y * Overall_scale + y_Shift;
	float t3 = x * Overall_scale + x_Shift;
	bool t4 = abs(t2) < abs(t3);
	float t5 = t4 ? abs(t3) : abs(t2);
	bool t6 = abs(t1) < t5;
	float t7 = t6 ? t5 : abs(t1);
	bool t8 = Axiom == 1;
	bool t9 = Axiom == 2;
	float t10 = t8 || t9 || (!t8 && !t9 && Axiom == 3) ? (t8 ? 0.5 : t9 ? 0.25 : 0.125) : 1.0;
	int tmp48 = 0;
	float tmp44 = t10;
	float tmp36 = (t10 + 1.0) * t10;
	for (;;) {
		int t32 = tmp48 + 1;
		float t33 = 0.5 * (tmp36 - tmp44) + tmp36;
		if ((t7 < tmp36 && !(t7 < tmp44)) || MAXDEPTH <= t32 || t33 - tmp36 < 1.0e-15) break;
		tmp48 = t32;
		float tmp44_next = tmp36;
		tmp36 = t33;
		tmp44 = tmp44_next;
	}
	bool t11 = t7 < tmp36;
	bool t12 = t7 < tmp44;
	int t13 = (!t11 || t12) && MAXDEPTH > tmp48 + 1 && 0.5 * (tmp36 - tmp44) + tmp36 - tmp36 < 1.0e-15 ? 1 : 2;
	int t14 = t11 && !t12 ? 0 : t13;
	bool t15 = t14 == 2;
	bool t16 = t14 == 0;
	int t17 = t6 ? (t4 ? 0 : 1) : 2;
	bool t18 = t17 == 0;
	bool t19 = t16 && t18;
	bool t20 = t16 && !t18;
	bool t21 = t17 == 1;
	bool t22 = t15 || t19 || (t20 && t21);
	float t23 = tmp36 + tmp44;
	float t24 = tmp36 - tmp44;
	float t25 = t3 / t24;
	float t26 = 2.0 * (0.5 - roundEven(t25 + 0.5) + t25) * Inner_scale;
	bool t27 = t20 && !t21;
	float t28 = t2 / t24;
	float t29 = 2.0 * (0.5 - roundEven(t28 + 0.5) + t28) * Inner_scale;
	float t30 = t1 / t24;
	float t31 = t27 ? 2.0 * (t1 - 0.5 * (t23 * (t7 / t1))) * Inner_scale / t24 : t1;
	x = (t22 ? (t15 ? t3 : t19 ? 2.0 * (t3 - 0.5 * (t23 * (t7 / t3))) * Inner_scale / t24 : t26) : t27 ? t26 : t3) * Outer_scale - x_Shift;
	y = (t22 ? (t15 ? t2 : t19 ? t29 : 2.0 * (t2 - 0.5 * (t23 * (t7 / t2))) * Inner_scale / t24) : t27 ? t29 : t2) * Outer_scale - y_Shift;
	z = (t22 ? (t15 ? t1 : 2.0 * (0.5 - roundEven(t30 + 0.5) + t30) * Inner_scale) : t31) * Outer_scale - z_Shift;
}
