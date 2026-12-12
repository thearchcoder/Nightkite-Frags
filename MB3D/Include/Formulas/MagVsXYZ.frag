#donotrun
// MagVsXYZ
// M3Formulas/MagVsXYZ.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=.5, SIPOWER=2
// Parameters
//   Double  Power     default 2
//   Double  Axiom 1   default 1.5707963
//   Double  Axiom 2   default 0.78539816
//   Double  CosShift  default 0
//   Double  CxM       default 1
//   Double  CyM       default 1
//   Double  CzM       default 1
//
// Description:
//
// MagVsXYZ, formula by M.Benesi.
// Shows off in one quadrant only.
// It is a "midway" of Cantor dust and Burning Ship, but in 3D!
// It is a bit different from the original version rendered in ChaosPro,
// but not that many (I don't know why ...)
//
// Complete formula:
//
// a:= Axiom 2
// b:= Pow * Axiom 1
// r:= sqrt(x*x+y*y+z*z)
//
// n_x=sqrt(a*x*x+r*r)
// n_y=sqrt(a*y*y+r*r)
// n_z=sqrt(a*z*z+r*r)
// n_x=n_x^Pow
// n_y=n_y^Pow
// n_y=n_y^Pow
//
// theta=atan2(b*fabs(x),r)
// phi  =atan2(b*fabs(y),r)
// tango=atan2(b*fabs(z),r)
//
// x := n_x*cos(Pow*theta+shift)+Cx*cxm
// y := n_y*cos(Pow*phi  +shift)+Cy*cym
// z := n_z*cos(Pow*tango+shift)+Cz*czm
//
// Implemented by Luca G.N. 2011
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group MagVsXYZ
// Power
uniform float Power; slider[-4,2,4]
// Axiom 1
uniform float Axiom_1; slider[-3.1415926,1.5707963,3.1415926]
// Axiom 2
uniform float Axiom_2; slider[-2,0.78539816,2]
// CosShift
uniform float CosShift; slider[-2,0,2]
// CxM
uniform float CxM; slider[-2,1,2]
// CyM
uniform float CyM; slider[-2,1,2]
#group default

void mb3d_magvsxyz_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float yy = y * y;
	float zz = z * z;
	float r2 = xx + (yy + zz);
	float r = sqrt(r2);
	float t1 = Power * Axiom_1;
	float t2 = Power * log2(sqrt(xx * Axiom_2 + r2));
	float t3 = Power * log2(sqrt(yy * Axiom_2 + r2));
	float t4 = Power * log2(sqrt(zz * Axiom_2 + r2));
	x = cos(atan(r, abs(x) * t1) * Power + CosShift) * (((exp2(m3_mod_trunc(t2, 1.0)) - 1.0) + 1.0) * exp2(trunc(t2))) + it.J1 * CosShift;
	y = cos(atan(r, abs(y) * t1) * Power + CosShift) * (((exp2(m3_mod_trunc(t3, 1.0)) - 1.0) + 1.0) * exp2(trunc(t3))) + it.J2 * CxM;
	z = cos(atan(r, abs(z) * t1) * Power + CosShift) * (((exp2(m3_mod_trunc(t4, 1.0)) - 1.0) + 1.0) * exp2(trunc(t4))) + it.J3 * CyM;
}
