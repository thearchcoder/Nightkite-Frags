#donotrun
// _PolyFold-sym
// M3Formulas/_PolyFold-sym.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Order        default 4
//   Double  Shift (deg)  default 0
//   Double  Shift x      default 0
//   Double  Shift y      default 0
//   Double  Skew (deg)   default 0
// Constants: double const0 = 6.283185307, double const1 = 0.017453293
//
// Description:
//
// Useful to get symmetric poly and star effects. Sym because on even orders it is a continue symmetrical transform.
// Also you can use Shift X, Y, and the angular shift without causing discontinuity.
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group _PolyFold-sym
// Order
uniform float Order; slider[-8,4,8]
// Shift (deg)
uniform float Shift_deg; slider[-2,0,2]
// Shift x
uniform float Shift_x; slider[-2,0,2]
// Shift y
uniform float Shift_y; slider[-2,0,2]
// Skew (deg)
uniform float Skew_deg; slider[-2,0,2]
#group default

void mb3d_polyfold_sym_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = y + Shift_y;
	float t2 = x + Shift_x;
	int t3 = int(roundEven((atan(t1, t2) + 0.017453293 * (Skew_deg + Shift_deg)) / 6.283185307 * Order));
	float t4 = 6.283185307 * (-float(t3) / Order) + 0.017453293 * Shift_deg;
	float t5 = sin(t4);
	float t6 = cos(t4);
	float t7 = t2 * t5 + t1 * t6;
	x = t1 * t5 - t2 * t6 - Shift_x;
	y = ((t3 & 1) == 0 ? -t7 : t7) - Shift_y;
}
