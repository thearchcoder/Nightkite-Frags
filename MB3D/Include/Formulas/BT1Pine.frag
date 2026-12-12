#donotrun
// BT1Pine
// M3Formulas/BT1Pine.m3f from github.com/thargor6/mb3d
// Status: verified (3 runs only matched with x87 FPU set to double precision (its 80 bit registers round differently, so long chaotic loops make errors compound))
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Double   Scale     default 2
//   Double   xOff      default 2
//   Double   pixel_x   default 1
//   Double   pixel_y   default 0
//   Double   pixel_z   default 0
//   Integer  T1_Count  default 1
// Constants: double const0 = 0.816496580927726, double const1 = 0.5773502691896258, double const2 = 0.7071067811865475
// Has a loop
//
// Description:  Transform 1 with Pine Tree Mandelbulb. T1_Count is the number of times you do T1
// before the PTM, if you want to increase the amount of details.  Probably never need more than 3.
//
// :D
//
//   M Benesi
//
// T1 loop:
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
// :end T1Loop;
//
//
// // STEP2: "Benesi pinetree"
// xt = x*x; yt = y*y; zt = z*z;
// t = 2*x/sqrt(yt+zt);
// x = xt-yt-zt+Cx;
// z = t*(yt-zt)+Cy;
// y = 2*t*y*z+Cz;

#group BT1Pine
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
// T1_Count
uniform int T1_Count; slider[0,1,10]
#group default

void mb3d_bt1pine_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float vx = x;
	float vy = y;
	float vz = z;
	int eax = (T1_Count & 255) | 0x00600000;
	for (;;) {
		int t13 = ((eax & 255) - 1) & 255;
		if (t13 == 0) break;
		float t14 = 0.7071067811865475 * (0.816496580927726 * vx - 0.5773502691896258 * vz);
		float t15 = 0.7071067811865475 * vy;
		float t16 = abs(t14 - t15);
		float t17 = abs(t14 + t15);
		float t18 = 0.7071067811865475 * (t16 + t17);
		float t19 = abs(0.5773502691896258 * vx + 0.816496580927726 * vz);
		vx = (0.816496580927726 * t18 + 0.5773502691896258 * t19) * Scale - xOff;
		vy = 0.7071067811865475 * (t17 - t16) * Scale;
		vz = (0.816496580927726 * t19 - 0.5773502691896258 * t18) * Scale;
		eax = (eax & -256) | t13;
	}
	float t1 = 0.7071067811865475 * (0.816496580927726 * vx - 0.5773502691896258 * vz);
	float t2 = 0.7071067811865475 * vy;
	float t3 = abs(t1 - t2);
	float t4 = abs(t1 + t2);
	float t5 = 0.7071067811865475 * (t3 + t4);
	float t6 = abs(0.5773502691896258 * vx + 0.816496580927726 * vz);
	float t7 = (0.816496580927726 * t5 + 0.5773502691896258 * t6) * Scale - xOff;
	float t8 = 0.7071067811865475 * (t4 - t3) * Scale;
	float t9 = t8 * t8;
	float t10 = (0.816496580927726 * t6 - 0.5773502691896258 * t5) * Scale;
	float t11 = t10 * t10;
	float t12 = (t7 + t7) / sqrt(t9 + t11);
	x = t7 * t7 - t9 - t11 + it.J1 * pixel_x;
	y = (t12 + t12) * t10 * t8 + it.J2 * pixel_z;
	z = t12 * (t9 - t11) + it.J3 * pixel_y;
}
