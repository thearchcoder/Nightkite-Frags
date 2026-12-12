#donotrun
// SphereIFS
// M3Formulas/SphereIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Radius               default 1
//   2doubles  Scale                default 2
//   2doubles  Z add                default 0
//   Double    Y add                default 0
//   2doubles  X add                default 3
//   Drecipro  Z size               default 1
//   Drecipro  Y size               default 1
//   Drecipro  X size               default 1
//   Integer   Apply scale+add      default 1
//   Integer   OTrap option (0..3)  default 0
//   Single    OTrap offset         default 1
//   Single    OTrap scale          default 1
//   Double    Inside radius        default -1
// Constants: int64 const0 = 9223372036854775807, int64 const1 = 9223372036854775807
// Reads memory at a computed index (turned into a select over 4 entries)
//
// Sphere dIFS with OTrap coloring options:
//
// 0: Change with DEstop
// 1: Change with X
// 2: Change with Y
// 3: Change with Z
//
// DEstop might vary on distance, choose OTrap_scale = 0 to switch off.
//
// Choose Inside radius a little lower than Radius to make a hollow sphere for transparent or inside rendering.

#group SphereIFS
// Radius
uniform float Radius; slider[-2,1,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-6,3,6]
// Z size
uniform float Z_size; slider[-2,1,2]
// Y size
uniform float Y_size; slider[-2,1,2]
// X size
uniform float X_size; slider[-2,1,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// OTrap option (0..3)
uniform int OTrap_option_0_3; slider[0,0,10]
// OTrap offset
uniform float OTrap_offset; slider[-2,1,2]
// OTrap scale
uniform float OTrap_scale; slider[-2,1,2]
// Inside radius
uniform float Inside_radius; slider[-2,-1,2]
#group default

float mb3d_sphereifs_p_rcp_Z_size;
float mb3d_sphereifs_p_rcp_Y_size;
float mb3d_sphereifs_p_rcp_X_size;

void mb3d_sphereifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = t1 ? x : t2;
	float t4 = y * Scale + Y_add;
	float t5 = t1 ? y : t4;
	float t6 = z * Scale + Z_add;
	float t7 = t1 ? z : t6;
	float t8 = t6 * mb3d_sphereifs_p_rcp_Z_size;
	float t9 = t2 * mb3d_sphereifs_p_rcp_X_size;
	float t10 = t4 * mb3d_sphereifs_p_rcp_Y_size;
	float t11 = sqrt(t8 * t8 + t9 * t9 + t10 * t10);
	float t12 = Inside_radius - t11;
	float t13 = t11 - Radius;
	float t14 = abs(mb3d_sphereifs_p_rcp_X_size) < abs(mb3d_sphereifs_p_rcp_Z_size) ? abs(mb3d_sphereifs_p_rcp_Z_size) : abs(mb3d_sphereifs_p_rcp_X_size);
	float t15 = (t12 < t13 ? t13 : t12) / (abs(mb3d_sphereifs_p_rcp_Y_size) < t14 ? t14 : abs(mb3d_sphereifs_p_rcp_Y_size));
	int t16 = OTrap_option_0_3 & 3;
	x = t3;
	y = t5;
	z = t7;
	it.Rout = t1 ? t15 / Scale : t15;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = (t16 == 0 ? it.RStopD : t16 == 1 ? t3 : t16 == 2 ? t5 : t7) * OTrap_scale + OTrap_offset;
}

void mb3d_sphereifs_prepare() {
	mb3d_sphereifs_p_rcp_Z_size = m3_rcp(Z_size);
	mb3d_sphereifs_p_rcp_Y_size = m3_rcp(Y_size);
	mb3d_sphereifs_p_rcp_X_size = m3_rcp(X_size);
}
