#donotrun
// _coordvspow
// M3Formulas/_coordvspow.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1, SIPOWER=2
// Parameters
//   Integer  Power %        default 100
//   Double   Float pow      default 1
//   Integer  Cylindric %    default 0
//   Integer  Spheric %      default 0
//   Integer  I.Cylindric %  default 0
//   Integer  I.Spheric %    default 0
//   Integer  Exp3D %        default 0
// Constants: double const0 = 0.01, double const1 = 0.5
//
// Description:
//
// With this tool you can create a custom linear combination of transformations.
// The basic is the power (standard White/Nylander theory), you can choose an arbitrary
// float number, and you can add/subtract various other coordinate transformations.
// Used alone with _addC allows you to create strange variations of the Mandelbulb.
// Please note that I wanted a general algorithm, so this is slow (especially the
// power routine). Only power = 1 is fast (simply gives x,y,z unaltered), and
// power = 0 is same as pow 1, to avoid bugs or weird stuff.
// Warning, the more transforms you turn on, more time is needed...
// Because a transform that has weight 0% is not calculated at all.
//
// version 1.0 - Power routine, Cylindric, Spheric and inverse ones
// version 1.1 - Experimental feature of exp3D(). Too bad triplex functions are really
// complicated (and slow!) and they don't give that many remarkable effects, but
// still they are not that bad. Sine function is even more complicated than exp,
// so I am undecided if implement it.
// version 2.0 (todo) - Add rotations for z axis (zx and zy)
// They should be done before and after all other ones (to give different looks to
// the transforms, mainly).
// final version 3.xxx (todo) - Add functions of x,y,z (log and sin. But log triplex
// expression seems to involve weird effects, so edventually only sin will be done)
// This will be more time consuming due to the complications of 3D-functions coding
//
// Everything coded by Luca GN 2011
// Triplex functions were expanded by BradC here: http://www.fractalforums.com/theory/triplex-algebra/60/
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group _coordvspow
// Power %
uniform int Power; slider[0,100,200]
// Float pow
uniform float Float_pow; slider[-2,1,2]
// Cylindric %
uniform int Cylindric; slider[0,0,10]
// Spheric %
uniform int Spheric; slider[0,0,10]
// I.Cylindric %
uniform int I_Cylindric; slider[0,0,10]
// I.Spheric %
uniform int I_Spheric; slider[0,0,10]
// Exp3D %
uniform int Exp3D; slider[0,0,10]
#group default

const float mb3d_coordvspow_LOG2E = 1.4426950408889634;

void mb3d_coordvspow_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Exp3D == 0;
	bool t2 = I_Spheric == 0;
	bool t3 = I_Cylindric == 0;
	bool t4 = Spheric == 0;
	bool t5 = Cylindric == 0;
	bool t6 = Power == 0;
	bool t7 = Float_pow != 1.0 && Float_pow != 0.0;
	float xx = x * x;
	float yy = y * y;
	float zz = z * z;
	float r = sqrt(xx + (yy + zz));
	float t8 = Float_pow * log2(r);
	float t9 = ((exp2(m3_mod_trunc(t8, 1.0)) - 1.0) + 1.0) * exp2(trunc(t8));
	float t10 = atan(y, x);
	float t11 = t10 * Float_pow;
	float t12 = z / r;
	float t13 = atan(sqrt(1.0 - t12 * t12) + 1.0, t12);
	float t14 = (t13 + t13) * Float_pow;
	float t15 = cos(t14);
	float t16 = t6 ? 0.0 : t7 ? 0.01 * (t9 * cos(t11) * t15 * float(Power)) : 0.01 * (x * float(Power));
	float rxy2 = xx + yy;
	float rxy = sqrt(rxy2);
	float t17 = t5 ? t16 : 0.01 * (rxy * float(Cylindric)) + t16;
	float t18 = t4 ? t17 : 0.01 * (sqrt(zz + rxy2) * float(Spheric)) + t17;
	float t19 = cos(y);
	float t20 = t3 ? t18 : 0.01 * (x * t19 * float(I_Cylindric)) + t18;
	float t21 = sin(y);
	float t22 = t2 ? t20 : 0.01 * (cos(z) * t21 * x * float(I_Spheric)) + t20;
	float t23 = z / rxy;
	float t24 = t23 * y;
	float t25 = mb3d_coordvspow_LOG2E * (t24 + t24);
	float t26 = ((exp2(m3_mod_trunc(t25, 1.0)) - 1.0) + 1.0) * exp2(trunc(t25));
	float t27 = t23 * x;
	float t28 = t27 - y;
	float t29 = t27 + y;
	float t30 = mb3d_coordvspow_LOG2E * (x - t24);
	float t31 = 0.5 * (((exp2(m3_mod_trunc(t30, 1.0)) - 1.0) + 1.0) * exp2(trunc(t30)));
	float t32 = t6 ? 0.0 : t7 ? 0.01 * (t9 * sin(t11) * t15 * float(Power)) : 0.01 * (y * float(Power));
	float t33 = t5 ? t32 : 0.01 * (t10 * float(Cylindric)) + t32;
	float t34 = t4 ? t33 : 0.01 * (atan(rxy, z) * float(Spheric)) + t33;
	float t35 = t3 ? t34 : 0.01 * (x * t21 * float(I_Cylindric)) + t34;
	float t36 = sin(z);
	float t37 = t2 ? t35 : 0.01 * (t36 * (t21 * x) * float(I_Spheric)) + t35;
	float t38 = t6 ? 0.0 : t7 ? 0.01 * (t9 * sin(t14) * float(Power)) : 0.01 * (z * float(Power));
	float t39 = t4 ? t38 : 0.01 * (t10 * float(Spheric)) + t38;
	float t40 = t2 ? t39 : 0.01 * (t19 * x * float(I_Spheric)) + t39;
	float t41 = mb3d_coordvspow_LOG2E * rxy;
	x = t1 ? t22 : 0.01 * ((t26 * cos(t28) + cos(t29)) * t31 * float(Exp3D)) + t22;
	y = t1 ? t37 : 0.01 * ((sin(t29) - t26 * sin(t28)) * t31 * float(Exp3D)) + t37;
	z = t1 ? t40 : 0.01 * (((exp2(m3_mod_trunc(t41, 1.0)) - 1.0) + 1.0) * exp2(trunc(t41)) * t36 * float(Exp3D)) + t40;
}
