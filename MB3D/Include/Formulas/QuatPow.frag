#donotrun
// QuatPow
// M3Formulas/QuatPow.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1, SIPOWER=2
// Parameters
//   Double  p       default 2
//   Double  p of i  default 0
//   Double  p of j  default 0
//   Double  p of k  default 0
//   Double  apx     default 1
//   Double  apy     default 1
//   Double  apz     default 1
//   Double  apw     default 1
//   Double  C mul   default 1
// Constants: double const0 = 1e-200, double const1 = 0.5, double const2 = 460
//
// This is a slow formula. If you don't like to wait, don't use it.
// This 4-D formula raises the coord. quat by arbitrary quat powers, following Hamiltonian theory.
// Plus, you can play with "anisotropic" angular powers; they are apx,apy,apz,apw. They give strange sharpy effects.
// If this is not enough, you can modify the influence of c premultiplying it by a factor.
// Don't use this formula mindlessly; remember that negative powers are not supported by MB.
// ----------------
// P is the quaternion that contains (px,py,pz,pw).
// C is the quaternion that contains (Cx,Cy,Cz,Cw).
// Defining quat multiplication as follows (non-commutative rule);
// A q* B := ( Ax Bx - Ay By - Az Bz - Aw Bw , Ax By + Ay Bx + Az Bw - Aw Bz ,  Ax Bz - Ay Bw + Az Bx + Aw By , Ax Bw + Ay Bz - Az By + Aw Bx)
// A + B  := ( Ax + Bx , ... , Aw + Bw ) term by term sum
// log() and exp() are _log4D and _exp4D formulas respectively
// ----------------
//
//   S' = log( S )
//   S'' is obtained multiplying S'x by apx, S'y by apy ...
//   S''' = S'' q* P
//   S'''' = exp ( S''')
//   S''''' = S'''' + ( C * cmul )
//
// ----------------
// FORMULA AND IMPLEMENTATION; 100% by Luca G.N. 2011.
// mod_trunc(a, b) = C fmod(a, b) = a - b * trunc(a / b), sign of a

#group QuatPow
// p
uniform float p_; slider[-4,2,4]
// p of i
uniform float p_of_i; slider[-2,0,2]
// p of j
uniform float p_of_j; slider[-2,0,2]
// p of k
uniform float p_of_k; slider[-2,0,2]
// apx
uniform float apx; slider[-2,1,2]
// apy
uniform float apy; slider[-2,1,2]
// apz
uniform float apz; slider[-2,1,2]
// apw
uniform float apw; slider[-2,1,2]
// C mul
uniform float C_mul; slider[-2,1,2]
#group default

const float mb3d_quatpow_LOG2E = 1.4426950408889634;

void mb3d_quatpow_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = sqrt(w * w + y * y + z * z);
	bool t2 = t1 < 0.0 || t1 > 0.0;
	float t3 = x * x + t1 * t1;
	float t4 = (t2 ? (t3 < 0.0 ? 460.0 : 0.5 * log(t3)) : x < 0.0 ? 460.0 : log(x)) * apx;
	float t5 = atan(t1, x) / t1;
	float t6 = (t2 ? y * t5 : y) * apy;
	float t7 = (t2 ? z * t5 : z) * apz;
	float t8 = (t2 ? w * t5 : w) * apw;
	float t9 = mb3d_quatpow_LOG2E * (t4 * p_ - t6 * p_of_i - t7 * p_of_j - t8 * p_of_k);
	float t10 = ((exp2(m3_mod_trunc(t9, 1.0)) - 1.0) + 1.0) * exp2(trunc(t9));
	float t11 = t4 * p_of_k + t6 * p_of_j - t7 * p_of_i + t8 * p_;
	float t12 = t4 * p_of_i + t6 * p_ + t7 * p_of_k - t8 * p_of_j;
	float t13 = t4 * p_of_j - t6 * p_of_k + t7 * p_ + t8 * p_of_i;
	float t14 = sqrt(t11 * t11 + t12 * t12 + t13 * t13);
	float t15 = t10 * sin(t14);
	float t16 = t14 < 0.0 ? t15 : t15 / t14;
	x = t10 * cos(t14) + it.J1 * C_mul;
	y = t12 * t16 + it.J2 * C_mul;
	z = t13 * t16 + it.J3 * C_mul;
	w = t11 * t16;
}
