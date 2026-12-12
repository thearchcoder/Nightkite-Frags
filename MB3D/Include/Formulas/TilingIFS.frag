#donotrun
// TilingIFS
// M3Formulas/TilingIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=21, SSE2
// Parameters
//   Double   Z offset         default 0
//   Double   Y offset         default 0
//   Double   X offset         default 0
//   Double   Y size           default 2
//   Double   X size           default 2
//   Double   TY offset        default 0
//   Double   TX offset        default 0
//   Integer  XZY instead ZYX  default 1
// Reads memory at a computed index (turned into a select over 2 entries)
// Writes memory at a computed index (turned into selects over 2 entries)
//
// A tiling transform to spread objects along the x and y axis,
// or along the z and y axis if the last parameter is set to 1.
//
// Use the first 3 parameters to shift the objects.
// Use the size and T parameters to adjust the object in the tile.
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group TilingIFS
// Z offset
uniform float Z_offset; slider[-2,0,2]
// Y offset
uniform float Y_offset; slider[-2,0,2]
// X offset
uniform float X_offset; slider[-2,0,2]
// Y size
uniform float Y_size; slider[-4,2,4]
// X size
uniform float X_size; slider[-4,2,4]
// TY offset
uniform float TY_offset; slider[-2,0,2]
// TX offset
uniform float TX_offset; slider[-2,0,2]
// XZY instead ZYX
uniform int XZY_instead_ZYX; slider[0,1,10]
#group default

void mb3d_tilingifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	int t1 = XZY_instead_ZYX & 1;
	bool t2 = t1 == 0;
	float t3 = ((t2 ? x : y) - X_offset) / X_size;
	float t4 = (t3 - float(int(roundEven(t3)))) * X_size + TX_offset;
	int t5 = (8 - (t1 << 3)) << 1;
	bool t6 = t5 == 0;
	float t7 = (t6 ? x : z) - Z_offset;
	float t8 = ((t2 ? y : z) - Y_offset) / Y_size;
	float t9 = (t8 - float(int(roundEven(t8)))) * Y_size + TY_offset;
	bool t10 = t1 == 1;
	x = t2 ? t4 : t6 ? t7 : x;
	y = t2 ? t9 : t10 ? t4 : y;
	z = t10 ? t9 : t5 == 16 ? t7 : z;
}
