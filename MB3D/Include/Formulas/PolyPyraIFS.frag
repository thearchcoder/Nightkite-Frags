#donotrun
// PolyPyraIFS
// M3Formulas/PolyPyraIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double    Height fix       default 1
//   2doubles  Scale            default 2
//   2doubles  Z add            default 0
//   Double    Y add            default 0
//   Double    X add            default 0
//   Double    XZ angle         default 60
//   Integer   Apply scale+add  default 1
//   Integer   PolyFold Order   default 5
//   Double    Cuts fix         default 0
//   Double    Initial z add    default 1
//   Double    Star             default 0
//   Double    OTrapOnIts       default 0.1
//   Double    OTrapOffset      default 0.1
//   Double    OTrapSides       default -0.1
// Constants: double const0 = 0.159154943, double const1 = -6.283185307, double const2 = 1.57079632675, double const3 = 0.017453293
//
// Powerful generator of pyramid/polygonal shapes. Using the Navi real-time preview mode is a must with this.
//
// * Truncated pyramids;
// - Set a positive "Cuts fix" value, and the pyramid will be truncated.
//
// * Stars;
// - Set a positive "Star" value, and the pyramid will look like a star in the default view.
// (click on 'reset' button to see the effect).
//
// *** Special modes ***
//
// * To get cones (not pyramids);
// - Use a big value as PolyFold Order. I know it's approximeted... but it's good enough
// * You can use cylinderIFS with "tip" to get the exact solid.
//
// * To get extruded polyhedrons (not pyramids);
// - Use a xz angle like 90.1 - Not just 90. I know it's approximeted... but it's good enough
// - Set "Initial z add" to a big negative value (-200 or something)
// - Go to Navigator and adjust visually other parameters to get a good solid
//
// * To get cylinders (not pyramids);
// - Combine the previous techniques ;)
// * You can use cylinderIFS to get the exact solid.
//
// ------- UPDATED WITH TRAPCOLORS! -------
//
// Works fine except sides (that should color each side with a different color) buggy for some orders.
// Definitely not a big issue imho!
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group PolyPyraIFS
// Height fix
uniform float Height_fix; slider[-2,1,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// XZ angle
uniform float XZ_angle; slider[-120,60,120]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// PolyFold Order
uniform int PolyFold_Order; slider[0,5,10]
// Cuts fix
uniform float Cuts_fix; slider[-2,0,2]
// Initial z add
uniform float Initial_z_add; slider[-2,1,2]
// Star
uniform float Star; slider[-2,0,2]
// OTrapOnIts
uniform float OTrapOnIts; slider[-2,0.1,2]
// OTrapOffset
uniform float OTrapOffset; slider[-2,0.1,2]
// OTrapSides
uniform float OTrapSides; slider[-2,-0.1,2]
#group default

void mb3d_polypyraifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = float(int(roundEven(0.159154943 * (1.57079632675 - atan(t2, t3)) * float(PolyFold_Order))));
	float t6 = -6.283185307 * (t5 / float(PolyFold_Order));
	float t7 = cos(t6);
	float t8 = sin(t6);
	float t9 = 0.017453293 * XZ_angle;
	float t10 = (t2 * t7 - t3 * t8 + abs((t2 * t8 + t3 * t7) * Star)) * sin(t9);
	float t11 = t10 + -(t4 + Initial_z_add) * cos(t9);
	float t12 = abs(t4 - Cuts_fix) - Height_fix;
	float t13 = t11 <= t12 ? t12 : t11;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t13 / Scale : t13;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
	it.Dfree1 = abs(float(it.ItResultI) * OTrapOnIts + OTrapOffset + t5 * OTrapSides);
}
