#donotrun
// RoomDoorsIFS
// M3Formulas/RoomDoorsIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double       WofWall (- for roof)  default 0.1
//   Double       HofWall               default 1
//   Double       HofDoor               default 0.65
//   2doubles     Scale                 default 2
//   Double       Z add                 default 0
//   Double       Door pos (Y+)         default 0
//   Double       Wall pos (X+)         default -2
//   Integer      PFOrder, apply if +   default -4
//   Double       WofDoor               default 0.2
//   Doubleangle  Wall Rho              default 0
//   Doubleangle  DoorSides Rho         default 0
//   Integer      DoorPeriod (0 OFF)    default 0
//   Double       ArcR                  default 1e-25
//   Double       OTrapOnIts            default 0.1
//   Double       OTrapOffset           default 0
//   Double       OTrapRoof (neg OFF)   default -1
// Constants: double const0 = 0.5, double const1 = 0.159154943, double const2 = -6.283185307, double const3 = 1.57079632675, double const4 = -30
//
// Tried to make a very flexible tool for generating "realistic" rooms, hope it helps.
//
// - WofWall; If positive, there will be no roof, else there will be one. This is the thickness of walls / 2,
// and the thickness of the roof itself.
// - HofWall; Using z as a fixed reference, this will be the total height of the room.
// - HofDoor, total height of each door, IF ArcR is left at its default value (positive & near to 0).
// - Door,Wall pos; Will also modify x and y values if PFOrder > 0. PForder works as normal "Apply scale + add" but
//   also changes room's shape of course.
// - WofDoor; Make the doors bigger/smaller.
// - Wall rho; Useful to create pyramids or strange walls.
// - DS rho; Makes the doors trapezoidal.
// - Door period; Instead of a door for each wall, you can see a door for each x walls, 0 to disable. Can have odd effects.
// - ArcR; Has nice effects depending on its value compared to WoD;
//   - if AR < 0, the arc will be acute. Bigger R = more acute = higher arc.
//   - if AR = 0, the arc will be round.
//   - if AR < WoD, the arc will be composite (except if AR <= 0).
//   - if AR = WoD, the arc will be round.
//   - if AR > WoD, the arc will be depressed. Bigger R = higher arc.
// - OTrapRoof; You can choose a different color for the roof (useful for some effects in OT mode). Disable with neg values.
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range
// signbit(x) true if the sign bit is set (also for -0.0)
// udiv(a, b), urem(a, b): unsigned 32-bit division and remainder

#group RoomDoorsIFS
// WofWall (- for roof)
uniform float WofWall_for_roof; slider[-2,0.1,2]
// HofWall
uniform float HofWall; slider[-2,1,2]
// HofDoor
uniform float HofDoor; slider[-2,0.65,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Door pos (Y+)
uniform float Door_pos_Y; slider[-2,0,2]
// Wall pos (X+)
uniform float Wall_pos_X; slider[-4,-2,4]
// PFOrder, apply if +
uniform int PFOrder_apply_if; slider[-8,-4,10]
// WofDoor
uniform float WofDoor; slider[-2,0.2,2]
// Wall Rho
uniform float Wall_Rho; slider[-180,0,180]
// DoorSides Rho
uniform float DoorSides_Rho; slider[-180,0,180]
// DoorPeriod (0 OFF)
uniform int DoorPeriod_0_OFF; slider[0,0,10]
// ArcR
uniform float ArcR; slider[-2,1e-25,2]
// OTrapOnIts
uniform float OTrapOnIts; slider[-2,0.1,2]
// OTrapOffset
uniform float OTrapOffset; slider[-2,0,2]
// OTrapRoof (neg OFF)
uniform float OTrapRoof_neg_OFF; slider[-2,-1,2]
#group default

float mb3d_roomdoorsifs_p_sin_Wall_Rho;
float mb3d_roomdoorsifs_p_cos_Wall_Rho;
float mb3d_roomdoorsifs_p_sin_DoorSides_Rho;
float mb3d_roomdoorsifs_p_cos_DoorSides_Rho;

void mb3d_roomdoorsifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = PFOrder_apply_if < 0;
	float t2 = x * Scale;
	float t3 = y * Scale;
	int t4 = int(roundEven(0.159154943 * (1.57079632675 - atan(t2, t3)) * float(PFOrder_apply_if)));
	float t5 = -6.283185307 * (float(t4) / float(PFOrder_apply_if));
	float t6 = cos(t5);
	float t7 = sin(t5);
	float t8 = t2 * t6 - t3 * t7 + Wall_pos_X;
	float t9 = t2 * t7 + t3 * t6 + Door_pos_Y;
	float t10 = z * Scale + Z_add;
	bool t11 = !m3_signbit(WofWall_for_roof);
	bool t12 = DoorPeriod_0_OFF <= 0;
	bool t13 = m3_urem(t4 + 256, DoorPeriod_0_OFF) == 1;
	float t14 = t10 * mb3d_roomdoorsifs_p_sin_Wall_Rho + t8 * mb3d_roomdoorsifs_p_cos_Wall_Rho;
	float t15 = abs(WofWall_for_roof) - abs(t14);
	float t16 = abs(t9) * mb3d_roomdoorsifs_p_cos_DoorSides_Rho - t10 * mb3d_roomdoorsifs_p_sin_DoorSides_Rho - WofDoor;
	float t17 = -HofDoor - t10;
	bool t18 = ArcR <= 0.0;
	float t19 = abs(t9) - (t18 ? ArcR : 0.0);
	float t20 = sqrt(t17 * t17 + t19 * t19) - (t18 ? WofDoor - ArcR : ArcR);
	float t21 = t17 <= t20 ? t17 : t20;
	float t22 = t16 <= t21 ? t21 : t16;
	float t23 = -(!t12 && !t13 ? t15 : (t12 || t13) && !(t15 <= t22) ? t22 : t15);
	float t24 = abs(t10 + HofWall) + WofWall_for_roof;
	float t25 = t14 + WofWall_for_roof;
	float t26 = t24 <= t25 ? t25 : t24;
	bool t27 = t26 - 30.0 * it.Rold <= 0.0;
	bool t28 = OTrapRoof_neg_OFF <= 0.0;
	bool t29 = !t27 || t28;
	float t30 = t11 ? t23 : !t11 && (t29 || (t27 && !t28)) && !(t23 <= t26) ? t26 : t23;
	float t31 = 0.5 * HofWall;
	float t32 = abs(t10 + t31) - t31;
	float t33 = t30 <= t32 ? t32 : t30;
	x = t1 ? x : t8;
	y = t1 ? y : t9;
	z = t1 ? z : t10;
	it.Rout = t1 ? t33 / Scale : t33;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = (t11 ? 0 : t29 ? 0 : 1) == 0 ? float(it.ItResultI) * OTrapOnIts + OTrapOffset : t11 ? it.Dfree1 : t29 ? it.Dfree1 : OTrapRoof_neg_OFF;
}

void mb3d_roomdoorsifs_prepare() {
	mb3d_roomdoorsifs_p_sin_Wall_Rho = sin(radians(Wall_Rho));
	mb3d_roomdoorsifs_p_cos_Wall_Rho = cos(radians(Wall_Rho));
	mb3d_roomdoorsifs_p_sin_DoorSides_Rho = sin(radians(DoorSides_Rho));
	mb3d_roomdoorsifs_p_cos_DoorSides_Rho = cos(radians(DoorSides_Rho));
}
