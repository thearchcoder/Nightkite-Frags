#donotrun
// cylinderIFS
// M3Formulas/cylinderIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Radius               default 1
//   2doubles  X halfwidth          default 1
//   2doubles  Scale                default 2
//   Double    Z add                default 0
//   Double    Y add                default 0
//   Double    X add                default 3
//   Double    Barrel               default 0
//   Double    Tip                  default 0
//   Integer   apply scale+add      default 1
//   Integer   OTrap option (0..3)  default 0
//   Single    OTrap offset         default 1
//   Single    OTrap scale          default 1
//   Double    Inside radius        default -1
// Constants: int64 const0 = 9223372036854775807, int64 const1 = 9223372036854775807
// Reads memory at a computed index (turned into a select over 4 entries)
//
// Cylinder shape dIFS with OTrap coloring options:
//
// 0: Change with DEstop
// 1: Change with X
// 2: Change with Y
// 3: Change with Z
//
// DEstop might vary on distance, choose OTrap_scale = 0 to switch off.
//
// You have to choose the 2nd coloring choice with orbit trap to see these changes.

#group cylinderIFS
// Radius
uniform float Radius; slider[-2,1,2]
// X halfwidth
uniform float X_halfwidth; slider[-2,1,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-6,3,6]
// Barrel
uniform float Barrel; slider[-2,0,2]
// Tip
uniform float Tip; slider[-2,0,2]
// apply scale+add
uniform int apply_scale_add; slider[0,1,10]
// OTrap option (0..3)
uniform int OTrap_option_0_3; slider[0,0,10]
// OTrap offset
uniform float OTrap_offset; slider[-2,1,2]
// OTrap scale
uniform float OTrap_scale; slider[-2,1,2]
// Inside radius
uniform float Inside_radius; slider[-2,-1,2]
#group default

void mb3d_cylinderifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = t1 ? x : t2;
	float t4 = y * Scale + Y_add;
	float t5 = t1 ? y : t4;
	float t6 = z * Scale + Z_add;
	float t7 = t1 ? z : t6;
	float t8 = abs(t2) - X_halfwidth;
	float t9 = sqrt(t4 * t4 + t6 * t6);
	float t10 = abs(t2) < X_halfwidth ? abs(t2) : X_halfwidth;
	float t11 = t10 * t10 * Barrel;
	float t12 = t2 * Tip;
	float t13 = Inside_radius - t9 - t11 - t12;
	float t14 = t9 - Radius + t11 + t12;
	float t15 = t13 < t14 ? t14 : t13;
	float t16 = t8 < t15 ? t15 : t8;
	int t17 = OTrap_option_0_3 & 3;
	x = t3;
	y = t5;
	z = t7;
	it.Rout = t1 ? t16 / Scale : t16;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = (t17 == 0 ? it.RStopD : t17 == 1 ? t3 : t17 == 2 ? t5 : t7) * OTrap_scale + OTrap_offset;
}
