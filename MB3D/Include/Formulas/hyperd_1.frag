#donotrun
// hyperd_1
// M3Formulas/hyperd_1.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1, SIPOWER=2
// Parameters
//   Double   w add               default 0
//   Integer  IntPower (2 to 16)  default 8
//   Double   ZW mul              default 0
//   Double   YW mul              default 1
//   Double   YZ mul              default 1
// Has a loop
//
// Description:
//
// This formula was inspired by:
// http://www.fractalforums.com/general-discussion-b77/hyper-dual-numbers/
// It is mathematically meaningless - but can give cool fractals
//
//  // original formula:
//  // a.x*b.x, a.x*b.y + a.y*b.x, a.x*b.z+a.z*b.x,  a.x*b.w+a.y*b.z+a.z*b.y+a.w*b.x
//  // was too unregular - especially x component so I fixed
//
//  a=x, b=y, c=z, d=w,  pow = IntPower;
//  do { // do allows you to choose a higher pow
//  newa = xa - yb - ( zc + wd ) - ( zd + wc )*zwMul; // instead of xa
//  // if you remove yb and ( zc + wd ) you get weird things...
//  newb = xb + ya;
//  newc = xc + za + ( yd + wb )*ywMul;
//  newd = xd + wa + ( yc + zb )*yzMul;
//  pow--, a=newa, ... d=newd;
//  } while pow>0;
//  x=a+Cx, y=b+Cy, z=c+Cz, w=d+Cw
//
// LUCAGN 2011

#group hyperd_1
// w add
uniform float w_add; slider[-2,0,2]
// IntPower (2 to 16)
uniform int IntPower_2_to_16; slider[0,8,16]
// ZW mul
uniform float ZW_mul; slider[-2,0,2]
// YW mul
uniform float YW_mul; slider[-2,1,2]
// YZ mul
uniform float YZ_mul; slider[-2,1,2]
#group default

void mb3d_hyperd_1_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float z0 = z;
	float tmp36 = w + w_add;
	float tmp28 = z0;
	float tmp20 = y0;
	float tmp12 = x0;
	int eax = (IntPower_2_to_16 < 17 && IntPower_2_to_16 >= 1 ? IntPower_2_to_16 : 2) - 1;
	for (;;) {
		int t1 = eax - 1;
		if (t1 <= 0) break;
		float tmp36_next = x0 * tmp36 + w * tmp12 + (y0 * tmp28 + z0 * tmp20) * YZ_mul;
		float tmp28_next = x0 * tmp28 + z0 * tmp12 + (y0 * tmp36 + w * tmp20) * YW_mul;
		float tmp20_next = x0 * tmp20 + y0 * tmp12;
		tmp12 = x0 * tmp12 - y0 * tmp20 - (z0 * tmp28 + w * tmp36) + (z0 * tmp36 + w * tmp28) * ZW_mul;
		eax = t1;
		tmp36 = tmp36_next;
		tmp28 = tmp28_next;
		tmp20 = tmp20_next;
	}
	x = x0 * tmp12 - y0 * tmp20 - (z0 * tmp28 + w * tmp36) + (z0 * tmp36 + w * tmp28) * ZW_mul + it.J1;
	y = x0 * tmp20 + y0 * tmp12 + it.J2;
	z = x0 * tmp28 + z0 * tmp12 + (y0 * tmp36 + w * tmp20) * YW_mul + it.J3;
	w = x0 * tmp36 + w * tmp12 + (y0 * tmp28 + z0 * tmp20) * YZ_mul + it.J4;
}
