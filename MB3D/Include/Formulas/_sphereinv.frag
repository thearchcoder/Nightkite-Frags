#donotrun
// _sphereinv
// M3Formulas/_sphereinv.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=8, DESCALE=0.2, DEOPTION=1
// Parameters
//   Double    X center           default 0
//   Double    Y center           default 0
//   Double    Z center           default 0
//   Drecipro  Radius             default 1
//   Dreci2    Rad2               default -1
//   Integer   FoldMode (1 or 2)  default 1
//
// Description:
//
// Sphere inversion in 3D with radius and center.
// Fold mode; enable this to get conditional inversions.
// MODE 1; inversion INSIDE a sphere. Choose Rad2<Radius
// to "cancel" the inversion inside a smaller sphere
// MODE 2; same as mode 1, but the "cancel" is a non
// conformal transformation.
// Formula by Luca GN 2011
//
// x', y', z' => Translate + scaling (by radius) of x, y, z with given params.
// Then, defined Rho = (x'*x'+y'*y'+z'*z'),
// ( folding mode section)
// x'' = x'/Rho
// y'' = y'/Rho
// z'' = z'/Rho
// For your convenience, x'',y'',z'' are translated back.
// Basic formula and explanations can be read here;
// http://en.wikipedia.org/wiki/Inversive_geometry
//
// "Folding modes" & optimizations
//
// Folding mode criteria ;
// if rho < Radius & rho > Rad2, do the transform
// if rho < Radius & rho < Rad2, do the transform but
// in mode 1, let rho = Rad2 (conformal - undo the inversion inside a sphere)
// in mode 2, let rho = 2 Rad2 - rho (non conformal "reversal" inversion)
// if rho > Rad2, don't do anything
//
// ------
// new version 19 may 2012
// Rewritten to fix some bugs, so now works better.
// It's incompatible with older program versions and params btw sorry... But works in the same way

#group _sphereinv
// X center
uniform float X_center; slider[-2,0,2]
// Y center
uniform float Y_center; slider[-2,0,2]
// Z center
uniform float Z_center; slider[-2,0,2]
// Radius
uniform float Radius; slider[-2,1,2]
// Rad2
uniform float Rad2; slider[-2,-1,2]
// FoldMode (1 or 2)
uniform int FoldMode_1_or_2; slider[0,1,10]
#group default

float mb3d_sphereinv_p_rcp_Radius;
float mb3d_sphereinv_p_rcp_Rad2;

void mb3d_sphereinv_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = x + X_center;
	float t2 = y + Y_center;
	float t3 = z + Z_center;
	float t4 = (t1 * t1 + t2 * t2 + t3 * t3) * mb3d_sphereinv_p_rcp_Radius;
	bool t5 = Rad2 < t4;
	bool t6 = FoldMode_1_or_2 == 2;
	bool t7 = (FoldMode_1_or_2 == 0 || t4 < 1.0) && (t5 || !t6 || (!t5 && t6));
	float t8 = 1.0 / t4;
	float t9 = 1.0 / (Rad2 - t4 + Rad2);
	x = t7 ? (t5 ? t1 * t8 - X_center : t6 ? t1 * t9 - X_center : t1 * mb3d_sphereinv_p_rcp_Rad2 - X_center) : x;
	y = t7 ? (t5 ? t2 * t8 - Y_center : t6 ? t2 * t9 - Y_center : t2 * mb3d_sphereinv_p_rcp_Rad2 - Y_center) : y;
	z = t7 ? (t5 ? t3 * t8 - Z_center : t6 ? t3 * t9 - Z_center : t3 * mb3d_sphereinv_p_rcp_Rad2 - Z_center) : z;
}

void mb3d_sphereinv_prepare() {
	mb3d_sphereinv_p_rcp_Radius = m3_rcp(Radius);
	mb3d_sphereinv_p_rcp_Rad2 = 1.0 / max(1e-30, Rad2);
}
