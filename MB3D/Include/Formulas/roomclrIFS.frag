#donotrun
// roomclrIFS
// M3Formulas/roomclrIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    RoomThick        default 0.1
//   2doubles  Scale            default 2
//   2doubles  Z add            default 0
//   Double    Y add            default 0
//   Double    X add            default 0
//   Double    Pinch / Punch    default 0.1
//   Integer   Apply scale+add  default 0
//   Double    X halfwidth      default 1
//   Double    Y halfwidth      default 1
//   Double    Z halfwidth      default 1
//   Double    OTClr L          default 2
//   Double    OTClr R          default 0
//   Double    OTClr            default 1
//
// An empty room, it's interesting because it has three selectable colors for the walls.
// Pinch/Punch makes the room look "spherical" if desired.
// Of course it's suitable to be used as a 'scenario' , not for iterations.
// Enable Color2 on choice to see colored DIFS!

#group roomclrIFS
// RoomThick
uniform float RoomThick; slider[-2,0.1,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Pinch / Punch
uniform float Pinch_Punch; slider[-2,0.1,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,0,10]
// X halfwidth
uniform float X_halfwidth; slider[-2,1,2]
// Y halfwidth
uniform float Y_halfwidth; slider[-2,1,2]
// Z halfwidth
uniform float Z_halfwidth; slider[-2,1,2]
// OTClr L
uniform float OTClr_L; slider[-4,2,4]
// OTClr R
uniform float OTClr_R; slider[-2,0,2]
// OTClr
uniform float OTClr; slider[-2,1,2]
#group default

void mb3d_roomclrifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = abs(t4) - Z_halfwidth;
	float t6 = abs(t3) - Y_halfwidth;
	bool t7 = t5 <= t6;
	float t8 = t7 ? t6 : t5;
	float t9 = abs(t2) - X_halfwidth;
	bool t10 = t8 <= t9;
	float t11 = abs((t10 ? t9 : t8) + sqrt(t2 * t2 + t3 * t3 + t4 * t4) * Pinch_Punch) - RoomThick;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t11 / Scale : t11;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = t10 ? OTClr : t7 ? OTClr : t4 >= 0.0 ? OTClr_R : OTClr_L;
}
