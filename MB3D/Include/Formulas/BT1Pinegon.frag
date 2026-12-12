#donotrun
// BT1Pinegon
// M3Formulas/BT1Pinegon.m3f from github.com/thargor6/mb3d
// Status: verified (2 runs only matched with x87 FPU set to double precision (its 80 bit registers round differently, so long chaotic loops make errors compound))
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
// Constants: double const0 = 0.816496580927726, double const1 = 0.5773502691896258, double const2 = 0.7071067811865475, double const3 = 3.1415926535898
// Has a loop
//
// Description:  Transform 1 with Pine Tree Mandelbulb. T1_Count is the number of times you do T1
// before the PTM, if you want to increase the amount of details.  Probably never need more than 3.
//
// AngleIter is the iteration number that the fractal is rotated on- IN RADIANS!!#$!@$  NOT DEGREES!#!@# (did this to save a few computations- but I actually think that M3D has a built in angle function that I can use, so will implement that later.. maybe).  Use for a single iteration of rotation.
//
// A_AfterIter is the iteration number that every iteration has a rotation applied afterwords.  Use to rotate every iteration past a certain point.
//
//   The rotation is just the yz plane (around the x axis), for symmetry, and ease of calculations.  To warp the fractal, and do other stuff, we'll have to introduce a more computationally intensive 3d rotation function (probably copy the _rotate.m3f....  :D) in the same location as the yz plane rotation.
//
//  Poly iter is the iteration that the polygonal transform is applied.  3 sides= triangle.  4=square....
//
// :D
//
//   M Benesi
//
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
//   Just a standard 2d rotation matrix around the x axis (yz-plane rotation).
// //  Polygon transform is here
//
// // STEP2: "Benesi pinetree"
// xt = x*x; yt = y*y; zt = z*z;
// t = 2*x/sqrt(yt+zt);
// x = xt-yt-zt+Cx*x_pixel_mult;
// z = t*(yt-zt)+Cy*y_pixel_mult;
// y = 2*t*y*z+Cz*z_pixel_mult;

#group BT1Pinegon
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
// PolyIterAfter
uniform int PolyIterAfter; slider[0,62,124]
// Sides
uniform float Sides; slider[-8,4,8]
#group default

void mb3d_bt1pinegon_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float vx = x;
	float vy = y;
	float vz = z;
	int eax = (T1_Count & 255) | 0x00600000;
	for (;;) {
		int t32 = ((eax & 255) - 1) & 255;
		if (t32 == 0) break;
		float t33 = 0.7071067811865475 * (0.816496580927726 * vx - 0.5773502691896258 * vz);
		float t34 = 0.7071067811865475 * vy;
		float t35 = abs(t33 - t34);
		float t36 = abs(t33 + t34);
		float t37 = 0.7071067811865475 * (t35 + t36);
		float t38 = abs(0.5773502691896258 * vx + 0.816496580927726 * vz);
		vx = (0.816496580927726 * t37 + 0.5773502691896258 * t38) * Scale - xOff;
		vy = 0.7071067811865475 * (t36 - t35) * Scale;
		vz = (0.816496580927726 * t38 - 0.5773502691896258 * t37) * Scale;
		eax = (eax & -256) | t32;
	}
	float t1 = 0.7071067811865475 * (0.816496580927726 * vx - 0.5773502691896258 * vz);
	float t2 = 0.7071067811865475 * vy;
	float t3 = abs(t1 - t2);
	float t4 = abs(t1 + t2);
	float t5 = 0.7071067811865475 * (t3 + t4);
	float t6 = abs(0.5773502691896258 * vx + 0.816496580927726 * vz);
	float t7 = (0.816496580927726 * t5 + 0.5773502691896258 * t6) * Scale - xOff;
	int t8 = (((eax & -256) | (((eax & 255) - 1) & 255)) & -256) | (AngleIter & 255);
	int t9 = it.ItResultI & 255;
	bool t10 = (((t8 & 255) - t9) & 255) == 0;
	int t11 = (t8 & -256) | (A_AfterIter & 255);
	int t12 = t11 & 255;
	int t13 = (t9 ^ 128) - 128;
	bool t14 = !t10 && ((t12 ^ 128) - 128 >= t13 && ((t12 - t9) & 255) != 0);
	int t15 = ((t14 ? t11 : t10 ? t8 : t11) & -256) | (PolyIter & 255);
	int t16 = ((t15 & -256) | (PolyIterAfter & 255)) & 255;
	bool t17 = (t16 ^ 128) - 128 >= t13 && ((t16 - t9) & 255) != 0;
	bool t18 = (((t15 & 255) - t9) & 255) != 0 && t17;
	float t19 = 0.7071067811865475 * (t4 - t3) * Scale;
	float t20 = sin(yz_angle);
	float t21 = (0.816496580927726 * t6 - 0.5773502691896258 * t5) * Scale;
	float t22 = cos(yz_angle);
	float t23 = t14 ? t19 : t19 * t20 - t21 * t22;
	float t24 = t14 ? t21 : t20 * t21 + t19 * t22;
	float t25 = 3.1415926535898 / Sides;
	float st0 = abs(atan(t24, t23));
	for (;;) {
		if (!(t25 < st0)) break;
		st0 = st0 - (t25 + t25);
	}
	float t26 = cos(st0);
	float t27 = t18 ? t23 : t26 * t23;
	float t28 = t27 * t27;
	float t29 = t18 ? t24 : t26 * t24;
	float t30 = t29 * t29;
	float t31 = (t7 + t7) / sqrt(t28 + t30);
	x = t7 * t7 - t28 - t30 + it.J1 * pixel_x;
	y = (t31 + t31) * t29 * t27 + it.J2 * pixel_z;
	z = t31 * (t28 - t30) + it.J3 * pixel_y;
}
