#donotrun
// _IFS_tess
// M3Formulas/_IFS_tess.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=1
// Parameters
//   Double   x Shift          default 0
//   Double   y Shift          default 0
//   Double   z Shift          default 0
//   Double   Scale            default 1
//   Double   Dispersion       default 1.707
//   Double   Atom size        default 1
//   Double   Rot-axiom (deg)  default -45
//   Integer  MAXDEPTH         default 10
//   Integer  Variation        default 1
// Constants: double const0 = 2, double const1 = 0.707106781, double const2 = 0.017453293, int const3 = 50, double const4 = 500
// Pops an empty x87 stack. Harmless on the CPU.
// Loop unrolled, fixed trip count
//
// Description:
// Be sure to apply this as a pretransform only with one iteration, I don't know what
// happens if you don't do so.
// This is a fractal linear tessellation in 3D (well, it looks more like 2D anyway).
// Uses an approximation of the IFS method.
// Remember, I said an approximation...
// So, you don't get the *same* result that you can get with "probability method", but
// you get it very faster and if you adjust parameters you can get very nice fractals.
// Remember that IFS programs need to allocate huge amounts of memory and take a long
// time for their computations, so approximation is also an advantage in terms of time.
// Anyway, this transform *must* be used as pre transform. NEVER iterate it, but change
// maxdepth instead. Don't worry, iterations are auto-limited to 40 (you will never
// need more than 20-25 iterations, anyway... :) )
// Everything outside the gasket will be brutally cutted off. It's necessary for a
// correct visualization. Always use an appropriate scale adjustment.
// TINY GUIDE: HOW TO GET SOME NICE FRACTALS
// Supposing to leave every other param as default:
// VARIATION = 1 + ROTAXIOM = -45 -> Heighway dragon (nicely curly)
// VARIATION = 0 + ROTAXIOM = 45 + ATOMSIZE = .5 + SCALE = 2 -> Twindragon (less disperse)
// VARIATION = 2 + ROTAXIOM = -45 -> Levy C "tree"
// VARIATION = 4 + ROTAXIOM = 45 + SCALE&DISP = 1 + ATOM = 1.1 -> Pytagoras tree (it's larger than dragons, zoom out)
// VARIATION = 4 + ROTAXIOM = 90 + SCALE&DISP = 1 + ATOM = 1.1 -> Mandelbrot tree (it's larger than dragons, zoom out)
// VARIATION = 4 + ROTAXIOM = 60 + SCALE&DISP = 1 + ATOM = 1.1 -> Equilateral tree (it's larger than dragons, zoom out)
// More equilateral variations: angle 30, 120
// ... experiment by yourself and find new variations :)
//
// Encoded directly from scratch, LucaGN 2011.
// I found very useful IDeviant's PDF tutorial for Pytagoras trees, so thank you!
//
// I also enclose the important part of the source code. Very simple, IFS transforms are simple!
//
// (... some checks and initializations. move y to x0, z to y0)
// loopbegin:
// if variation > 3
//  // Pytagoras mode
//  k =  abs(x0)
//  if x0 != 0
//   k = k / x0
//  endif
//  xt = x0 - k * dispersion
//  yt = y0 - 2 * dispersion
//  if k > 0
//   x0 = (+xt*cos(angle) - yt*sin(angle))
//   y0 = (+xt*sin(angle) + yt*cos(angle))
//  else
//   x0 = (+xt*cos(angle) + yt*sin(angle))
//   y0 = (-xt*sin(angle) + yt*cos(angle))
//  endif
// else
//  // Dragon mode
//  k=1
//  if x0 > y0
//   x0 = x0 - dispersion*(sqrt(2)/2)
//  else
//   y0 = y0 - dispersion*(sqrt(2)/2)
//   k=-k
//  endif
//  x0t = x0
//  x0 = (+x0t*cos(angle) - y0*sin(angle))
//  y0 = (+x0t*sin(angle) + y0*cos(angle))
//  if k>0
//  ( ... depending to the value of variation, swaps/changes sign of x&y)
// endif
// xt = x0 / (sqrt(2)/2)
// yt = y0 / (sqrt(2)/2)
// if abs(xt)< atomsz && abs(yt)< atomsz
//  x = xt
//  y = yt
//  ( and exit loop ... else control iteration count)
//  goto loopbegin
//  (... then scale it, translate back. If no iter was performed, cut off. Take care
//  of obvious special cases, like when x & y initially are < than atomsz. etc.)

#group _IFS_tess
// x Shift
uniform float x_Shift; slider[-2,0,2]
// y Shift
uniform float y_Shift; slider[-2,0,2]
// z Shift
uniform float z_Shift; slider[-2,0,2]
// Scale
uniform float Scale; slider[-2,1,2]
// Dispersion
uniform float Dispersion; slider[-3.414,1.707,3.414]
// Atom size
uniform float Atom_size; slider[-2,1,2]
// Rot-axiom (deg)
uniform float Rot_axiom_deg; slider[-90,-45,90]
// Variation
uniform int Variation; slider[0,1,10]
#group default

void mb3d_ifs_tess_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + x_Shift;
	bool t2 = abs(t1) < Atom_size;
	float t3 = y + y_Shift;
	bool t4 = abs(t3) < Atom_size;
	float t5 = z + z_Shift;
	bool t6 = abs(t5) < Atom_size;
	bool t7 = !t4 || !t6;
	bool t8 = Variation < 4;
	bool t9 = !t8 && t7;
	bool t10 = t3 < t5;
	bool t11 = (t10 ? -1.0 : 1.0) < 0.0;
	bool t12 = t8 && !t11;
	bool t13 = !t8 && t4 && t6;
	bool t14 = t8 && t11;
	bool t15 = Variation == 1;
	bool t16 = t14 && t15;
	bool t17 = t13 || t16;
	bool t18 = t14 && !t15;
	bool t19 = Variation == 2;
	bool t20 = t12 || t17 || (t18 && t19);
	bool t21 = t18 && !t19;
	bool t22 = Variation == 3;
	bool t23 = t21 && !t22;
	float t24 = abs(t3) == 0.0 ? abs(t3) : abs(t3) / t3;
	bool t25 = t24 < 0.0;
	float t26 = t3 - t24 * Dispersion;
	float t27 = 0.017453293 * Rot_axiom_deg;
	float t28 = cos(t27);
	float t29 = t26 * t28;
	float t30 = t5 - 2.0 * Dispersion;
	float t31 = sin(t27);
	float t32 = t30 * t31;
	float t33 = 0.707106781 * Dispersion;
	float t34 = t10 ? t3 : t3 - t33;
	float t35 = t34 * t31;
	float t36 = t10 ? t5 - t33 : t5;
	float t37 = t36 * t28;
	float t38 = -t35 - t37;
	float t39 = t37 + t35;
	float t40 = t34 * t28;
	float t41 = t36 * t31;
	float t42 = t40 - t41;
	float t43 = (t9 ? (t25 ? t29 + t32 : t29 - t32) : t20 ? (t12 ? t38 : t13 ? M3_NAN : t16 ? t39 : t42) : t23 ? t38 : t41 - t40) / 0.707106781;
	bool t44 = abs(t43) < Atom_size;
	float t45 = t30 * t28;
	float t46 = t26 * t31;
	float t47 = (t9 ? (t25 ? t45 - t46 : t46 + t45) : t20 ? (t12 ? t42 : t17 ? -(t13 ? t5 : t42) : t38) : t23 ? t42 : t39) / 0.707106781;
	bool t48 = abs(t47) < Atom_size;
	bool t49 = !t44 || !t48;
	bool t50 = t2 && t7 && (t9 || (t20 || t23 || (t21 && t22))) && (t49 || (t44 && t48)) && (t49 ? 0 : 1) != 1;
	bool t51 = !t2 || (t2 && t4 && t6);
	float t52 = t49 ? t3 : t43;
	float t53 = t49 ? t5 : t47;
	x = t50 ? 0.0 * t1 : (t51 ? t1 : t49 ? t1 : t1 / 0.707106781) * Scale - x_Shift;
	y = t50 ? 0.0 * t52 : (t51 ? t3 : t52) * Scale - y_Shift;
	z = t50 ? 0.0 * t53 : (t51 ? t5 : t53) * Scale - z_Shift;
}
