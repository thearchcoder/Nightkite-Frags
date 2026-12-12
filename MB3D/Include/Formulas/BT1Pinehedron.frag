#donotrun
// BT1Pinehedron
// M3Formulas/BT1Pinehedron.m3f from github.com/thargor6/mb3d
// Status: verified (3 runs only matched with x87 FPU set to double precision (its 80 bit registers round differently, so long chaotic loops make errors compound))
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double   Scale          default 2
//   Double   xOff           default 2
//   Double   pixel_x        default 1
//   Double   pixel_y        default 0
//   Double   pixel_z        default 0
//   Double   yz_angle       default 0
//   Integer  AngleIter      default 62
//   Integer  A_AfterIter    default 0
//   Integer  T1_Count       default 1
//   Integer  PolyIter       default 2
//   Integer  PolyIterAfter  default 62
//   Double   Sides          default 4
//   Double   Sides2         default 4
// Constants: double const0 = 0.816496580927726, double const1 = 0.5773502691896258, double const2 = 0.7071067811865475, double const3 = 3.1415926535898
// Has a loop
//
// Description:  Transform 1 with Pine Tree Mandelbulb. T1_Count is the number of times you do T1
// before the PTM, if you want to increase the amount of details.  Probably never need more than 3.
//
// AngleIter is the iteration number that is rotated on- the angle is in radians, not degrees (did this to save a few computations).  Use for a single iteration of rotation.
//
// A_AfterIter is the iteration number that every iteration has a rotation applied afterwords.  Use to rotate every iteration past a certain point.
//
//   The rotation is just the yz plane (around the x axis), for symmetry, and ease of calculations.  To warp the fractal, and do other stuff, we'll have to introduce a more computationally intensive 3d rotation function (probably copy the _rotate.m3f....  :D) in the same location as the yz plane rotation.
//
// Poly Iter, and polyafteriter are to add polyhedron transforms on specific iterations.. certain iterations affect certain locations.  ;)
//
//
// :D
//
//   M Benesi
//
// :T1 loop
//
// tx=(x*sqrt(2/3)-z*sqrt(1/3))*sqrt(1/2);
// z=abs(x*sqrt(1/3) + z*sqrt(2/3));
// x=abs(tx-y*sqrt(1/2));
// y=abs(tx+y*sqrt(1/2));
//
// tx=x*sqrt(1/2)+y*sqrt(1/2);
// y=-x*sqrt(1/2)+y*sqrt(1/2);
// x=tx*sqrt(2/3)+z*sqrt(1/3);
// z=-tx*sqrt(1/3)+z*sqrt(2/3);
//
// x=scale*x-offset;  //scale =2    offset=2
// y=scale*y;
// z=scale*z;
//
// :end T1Loop
//
// //rotation is here, with conditionals to determine whether to do it or not
//
// // STEP2: "Benesi pinetree"
// xt = x*x; yt = y*y; zt = z*z;
// t = 2*x/sqrt(yt+zt);
// x = xt-yt-zt+Cx*x_pixel_mult;
// z = t*(yt-zt)+Cy*y_pixel_mult;
// y = 2*t*y*z+Cz*z_pixel_mult;

#group BT1Pinehedron
// Scale
uniform float Scale; slider[-4,2,4]
// xOff
uniform float xOff; slider[-4,2,4]
// pixel_x
uniform float pixel_x; slider[-2,1,2]
// pixel_y
uniform float pixel_y; slider[-2,0,2]
// pixel_z
uniform float pixel_z; slider[-2,0,2]
// yz_angle
uniform float yz_angle; slider[-2,0,2]
// AngleIter
uniform int AngleIter; slider[0,62,124]
// A_AfterIter
uniform int A_AfterIter; slider[0,0,10]
// T1_Count
uniform int T1_Count; slider[0,1,10]
// PolyIter
uniform int PolyIter; slider[0,2,10]
#group default

void mb3d_bt1pinehedron_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float vx = x;
	float vy = y;
	float vz = z;
	int eax = (T1_Count & 255) | 0x00600000;
	for (;;) {
		int t33 = ((eax & 255) - 1) & 255;
		if (t33 == 0) break;
		float t34 = 0.7071067811865475 * (0.816496580927726 * vx - 0.5773502691896258 * vz);
		float t35 = 0.7071067811865475 * vy;
		float t36 = abs(t34 - t35);
		float t37 = abs(t34 + t35);
		float t38 = 0.7071067811865475 * (t36 + t37);
		float t39 = abs(0.5773502691896258 * vx + 0.816496580927726 * vz);
		vx = (0.816496580927726 * t38 + 0.5773502691896258 * t39) * Scale - xOff;
		vy = 0.7071067811865475 * (t37 - t36) * Scale;
		vz = (0.816496580927726 * t39 - 0.5773502691896258 * t38) * Scale;
		eax = (eax & -256) | t33;
	}
	int t1 = (((eax & -256) | (((eax & 255) - 1) & 255)) & -256) | (AngleIter & 255);
	int t2 = it.ItResultI & 255;
	bool t3 = (((t1 & 255) - t2) & 255) == 0;
	int t4 = (t1 & -256) | (A_AfterIter & 255);
	int t5 = t4 & 255;
	bool t6 = !t3 && ((t5 ^ 128) - 128 >= (t2 ^ 128) - 128 && ((t5 - t2) & 255) != 0);
	bool t7 = ((((((t6 ? t4 : t3 ? t1 : t4) & -256) | (PolyIter & 255)) & 255) - t2) & 255) == 0;
	float t8 = 0.7071067811865475 * (0.816496580927726 * vx - 0.5773502691896258 * vz);
	float t9 = 0.7071067811865475 * vy;
	float t10 = abs(t8 - t9);
	float t11 = abs(t8 + t9);
	float t12 = 0.7071067811865475 * (t10 + t11);
	float t13 = abs(0.5773502691896258 * vx + 0.816496580927726 * vz);
	float t14 = (0.816496580927726 * t12 + 0.5773502691896258 * t13) * Scale - xOff;
	float t15 = 0.7071067811865475 * (t11 - t10) * Scale;
	float t16 = sin(yz_angle);
	float t17 = (0.816496580927726 * t13 - 0.5773502691896258 * t12) * Scale;
	float t18 = cos(yz_angle);
	float t19 = t6 ? t15 : t15 * t16 - t17 * t18;
	float t20 = t6 ? t17 : t16 * t17 + t15 * t18;
	float t21 = t19 * t19 / (t20 * t20);
	float t22 = 1.0 / sqrt((t21 < 1.0 ? t21 : 1.0 / t21) + 1.0);
	float t23 = t22 * t20;
	float t24 = t22 * t19;
	float t25 = (t23 * t23 + t24 * t24) / (t14 * t14);
	float t26 = 1.0 / sqrt((t25 < 1.0 ? t25 : 1.0 / t25) + 1.0);
	float t27 = t7 ? t14 * t26 : t14;
	float t28 = t7 ? t24 * t26 : t19;
	float t29 = t28 * t28;
	float t30 = t7 ? t23 * t26 : t20;
	float t31 = t30 * t30;
	float t32 = (t27 + t27) / sqrt(t29 + t31);
	x = t27 * t27 - t29 - t31 + it.J1 * pixel_x;
	y = (t32 + t32) * t30 * t28 + it.J2 * pixel_z;
	z = t32 * (t29 - t31) + it.J3 * pixel_y;
}
