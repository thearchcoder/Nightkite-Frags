#donotrun
// TalisTpx
// M3Formulas/TalisTpx.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DESCALE=1.5, SIPOWER=2
// Parameters
//   Double   Z mul    default -1
//   Double   p3dx     default 1
//   Double   p3dy     default 0
//   Double   p3dz     default 0
//   Double   a1       default 1
//   Double   a2       default 0
//   Double   a3       default 0
//   Integer  Int pow  default 8
// Has a loop
//
// Description:
//
// Talis-like 3D set, based on D. White's new "triplex formulas".
// The base are the fast non-trig formulas, reported by Bugman's site.
// ( http://bugman123.com/Hypercomplex/index.html )
//
// This formula comes from Fractal Explorer, and the D.H. Van den Berghe
// Ultra Fractal version made in 2010. Added some "extra" parameters.
// Too bad, this implementation does not look good in 3D, because Talis
// uses a fractional formula. 2D sections at z=0 still show the original fractal.
// Maybe, playing with the parameters you can find something interesting?
// Tip. Try to make hybrids with Magnet.
// This implementation is by Luca GN 2011
//
// // z = ((a1*z^pow + a2*z + a3*c) / (z + p3d) + (1-a3)*pixel
// x1=x; y1=y; z1=z;
// i=pow-1;
// r1 = sqrt(x*x+y*y);
// repeat
// // raise z to an int power
// r2 = sqrt(x1*x1+y1*y1);
// z1' = r2 * z - r1 * z1;
// z1' *= zmul;
// r2 = (1 - z * z1/(r1*r2));
// x1' = +(x * x1 - y * y1) * r2;
// y1' = -(y * x1 + y1 * x) * r2;
// save y1',x1',z1'
// i=i-1;
// until i>0;
// x1 = x1*a1+x*a2+Cx*a3; y1 = y1*a1+y*a2+Cy*a3 ; z1 = z1*a1+z*a2+Cz*a3 ;
// // --- divide by z+p3d
// x2 = p3dx+x ; y2 = p3dy+y ; z2 = p3dz+z ;
// // ---
// R = x2*x2 + y2*y2 + z2*z2 ; r1 = sqrt(x1*x1+y1*y1); r2 = sqrt(x2*x2+y2*y2);
// z = r2 * z1 - r1 * z2; z = z / R;
// z *= zmul;
// R = (1 + z1 * z2/(r1*r2)) / R;
// x = +(x1 * x2 + y1 * y2) * R;
// y = -(x1 * y2 - y1 * x2) * R;
//
// x += Cx*(1-a3); y += Cy*(1-a3) ; z += Cz*(1-a3) ;

#group TalisTpx
// Z mul
uniform float Z_mul; slider[-2,-1,2]
// p3dx
uniform float p3dx; slider[-2,1,2]
// p3dy
uniform float p3dy; slider[-2,0,2]
// p3dz
uniform float p3dz; slider[-2,0,2]
// a1
uniform float a1; slider[-2,1,2]
// a2
uniform float a2; slider[-2,0,2]
// a3
uniform float a3; slider[-2,0,2]
// Int pow
uniform int Int_pow; slider[0,8,16]
#group default

void mb3d_talistpx_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 1.0 - a3;
	float rxy = sqrt(x * x + y * y);
	float tmp28 = z;
	float tmp20 = y;
	float tmp12 = x;
	int eax = (Int_pow <= 22 && Int_pow > 1 ? Int_pow : 8) - 1;
	for (;;) {
		int t16 = eax - 1;
		if (t16 <= 0) break;
		float t17 = sqrt(tmp12 * tmp12 + tmp20 * tmp20);
		float t18 = 1.0 - tmp28 * z / rxy / t17;
		tmp28 = (t17 * z - rxy * tmp28) * Z_mul;
		float tmp20_next = (y * tmp12 + x * tmp20) * t18;
		tmp12 = (x * tmp12 - y * tmp20) * t18;
		eax = t16;
		tmp20 = tmp20_next;
	}
	float t2 = sqrt(tmp12 * tmp12 + tmp20 * tmp20);
	float t3 = 1.0 - tmp28 * z / rxy / t2;
	float t4 = (x * tmp12 - y * tmp20) * t3 * a1 + (x * a2 + it.J1 * a3);
	float t5 = p3dx + x;
	float t6 = (y * tmp12 + x * tmp20) * t3 * a1 + (y * a2 + it.J2 * a3);
	float t7 = p3dy + y;
	float t8 = (t2 * z - rxy * tmp28) * Z_mul * a1 + (z * a2 + it.J3 * a3);
	float t9 = p3dz + z;
	float t10 = t5 * t5;
	float t11 = t7 * t7;
	float t12 = sqrt(t10 + t11);
	float t13 = sqrt(t4 * t4 + t6 * t6);
	float t14 = t10 + (t11 + t9 * t9);
	float t15 = (t8 * t9 / t12 / t13 + 1.0) / t14;
	x = it.J1 * t1 + (t4 * t5 + t6 * t7) * t15;
	y = it.J2 * t1 + (t5 * t6 - t4 * t7) * t15;
	z = t1 * it.J3 + (t12 * t8 - t13 * t9) / t14 * Z_mul;
}
