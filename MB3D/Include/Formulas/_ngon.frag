#donotrun
// _ngon
// M3Formulas/_ngon.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double   Order        default 4
//   Double   Shift (deg)  default 0
//   Double   Shift x      default 0
//   Double   Shift y      default 0
//   Double   Skew (deg)   default 0
//   Integer  No yfold     default 0
// Constants: double const0 = 6.283185307, double const1 = 0.017453293
//
// Description:
//
// Variation of PolyFolding; gets nearly identical results
// as the Apophysis variation. Beware, it's not conformal! :)
//
// Luca GN 2013
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group _ngon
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
// No yfold
uniform int No_yfold; slider[0,0,10]
#group default

void mb3d_ngon_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = y + Shift_y;
	float t2 = x + Shift_x;
	float t3 = (atan(t1, t2) + 0.017453293 * (Skew_deg + Shift_deg)) / 6.283185307 * Order;
	int t4 = int(roundEven(t3));
	float t5 = 6.283185307 * (-float(t4) / Order) + 0.017453293 * Shift_deg;
	x = t1 * sin(t5) - t2 * cos(t5) - Shift_x;
	y = 6.283185307 * ((No_yfold == 0 ? ((t4 & 1) == 0 ? float(t4) - t3 : t3 - float(t4)) : t3) / Order) - Shift_y;
}
