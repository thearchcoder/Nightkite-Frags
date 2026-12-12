#donotrun
// TgladDihed
// M3Formulas/TgladDihed.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Parameters
//   Integer  Log2Power (0 to 7)     default 0
//   Integer  Log2MapPower (0 to 7)  default 0
// Constants: double const0 = 0.5, double const1 = -3, double const2 = 2.8284271247461903, double const3 = 0.3535533905932738, double const4 = 3.181980515339464, double const5 = 2, double const6 = 10000000000
// Has a loop
//
// Description:
// Dihedral variant of Tglad's tetrahedral squaring.
// Very nice perpendicular Mandelbrot-like shapes.
//
//      float x=z.x; float y = z.y;
//      float j = x*x+y*y;
//      float Ni = -y*(j+1.)*(j-2.*x-1.)*(j+2.*x-1.);
//      float Nr= x*(j-1.)*(j*j+2.*j+4.*y*y+1.);
//      float C= (j-2.*y+1.)*(j+2.*y+1.);
//      C = 2. / (C*C);
//      z.x =Nr*C;
//      z.y = Ni*C;
//
// Implemented by Luca GN 2015

#group TgladDihed
// Log2Power (0 to 7)
uniform int Log2Power_0_to_7; slider[0,0,10]
// Log2MapPower (0 to 7)
uniform int Log2MapPower_0_to_7; slider[0,0,10]
#group default

void mb3d_tgladdihed_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	int t1 = ((Log2Power_0_to_7 & 255) << 8) | 0x006000E0;
	int t2 = Log2MapPower_0_to_7 & 255;
	float vx = x;
	float vy = y;
	float vz = z;
	int eax = (t1 & -65281) | ((int(uint(t1) >> 8) & 7) << 8);
	for (;;) {
		float t33 = vx * vx + vy * vy;
		float t34 = t33 + vz * vz;
		float t35 = (sqrt(t33) - vy) / vx;
		float t36 = t35 * t35;
		float t37 = sqrt(t34);
		float t38 = vz / t37;
		float t39 = 1.0 / (t36 + 1.0) * sqrt((1.0 - t38) / (t38 + 1.0));
		int t40 = (int(uint(eax << 16) >> 16) & 65280) | t2;
		float vx_2 = (t39 + t39) * t35;
		float vy_2 = t39 * (1.0 - t36);
		float tmp76 = t37;
		int eax_2 = (t40 & -256) | (t40 & 7);
		for (;;) {
			float t62 = vx_2 * vx_2 + vy_2 * vy_2;
			int t63 = int(uint(eax_2 << 16) >> 16);
			int t64 = ((t63 & 255) - 1) & 255;
			if (t62 >= 10000000000.0 || ((t64 ^ 128) - 128 < 0 || t64 == 0)) break;
			float t65 = 2.0 * vy_2;
			float t66 = (t62 - t65 + 1.0) * (t62 + t65 + 1.0);
			float t67 = 2.0 / (t66 * t66);
			float t68 = 2.0 * vx_2;
			vx_2 = t67 * (vx_2 * (t62 - 1.0) * (t62 * t62 + 2.0 * t62 + t65 * t65 + 1.0));
			vy_2 = t67 * (-vy_2 * (t62 + 1.0) * (t62 - t68 - 1.0) * (t62 + t68 - 1.0));
			tmp76 = tmp76 * tmp76;
			eax_2 = (t63 & 65280) | t64;
		}
		float t41 = vx_2 * vx_2 + vy_2 * vy_2;
		int t42 = int(uint(eax_2 << 16) >> 16);
		int t43 = ((t42 & 255) - 1) & 255;
		bool t44 = !(t34 >= 10000000000.0) && (!(t41 >= 10000000000.0) && !((t43 ^ 128) - 128 >= 0 && t43 != 0));
		int t45 = (t42 & 65280) | t43;
		int t46 = (t45 & -65281) | ((((int(uint(t45) >> 8) & 255) - 1) & 255) << 8);
		int t47 = int(uint(t46) >> 8) & 255;
		if (!t44 || ((t47 ^ 128) - 128 < 0 || t47 == 0)) break;
		float t48 = tmp76 * tmp76;
		float t49 = 2.0 * vy_2;
		float t50 = (t41 - t49 + 1.0) * (t41 + t49 + 1.0);
		float t51 = 2.0 / (t50 * t50);
		float t52 = t51 * (vx_2 * (t41 - 1.0) * (t41 * t41 + 2.0 * t41 + t49 * t49 + 1.0));
		float t53 = 2.0 * vx_2;
		float t54 = t51 * (-vy_2 * (t41 + 1.0) * (t41 - t53 - 1.0) * (t41 + t53 - 1.0));
		float t55 = t52 * t52 + t54 * t54;
		float t56 = sqrt(t55);
		float t57 = (t56 - t54) / t52;
		float t58 = t57 * t57;
		float t59 = 1.0 / (t58 + 1.0);
		float t60 = 2.0 / (t55 + 1.0);
		float t61 = t60 * t56;
		vx = t48 * ((t57 + t57) * t59) * t61;
		vy = t48 * (t59 * (1.0 - t58)) * t61;
		vz = (t60 - 1.0) * t48;
		eax = t46;
	}
	float t3 = vx * vx + vy * vy;
	float t4 = t3 + vz * vz;
	bool t5 = t4 >= 10000000000.0;
	float t6 = (sqrt(t3) - vy) / vx;
	float t7 = t6 * t6;
	float t8 = sqrt(t4);
	float t9 = vz / t8;
	float t10 = 1.0 / (t7 + 1.0) * sqrt((1.0 - t9) / (t9 + 1.0));
	int t11 = (int(uint(eax << 16) >> 16) & 65280) | t2;
	float vx_3 = (t10 + t10) * t6;
	float vy_3 = t10 * (1.0 - t7);
	float tmp76_2 = t8;
	int eax_3 = (t11 & -256) | (t11 & 7);
	for (;;) {
		float t69 = vx_3 * vx_3 + vy_3 * vy_3;
		int t70 = int(uint(eax_3 << 16) >> 16);
		int t71 = ((t70 & 255) - 1) & 255;
		if (t69 >= 10000000000.0 || ((t71 ^ 128) - 128 < 0 || t71 == 0)) break;
		float t72 = 2.0 * vy_3;
		float t73 = (t69 - t72 + 1.0) * (t69 + t72 + 1.0);
		float t74 = 2.0 / (t73 * t73);
		float t75 = 2.0 * vx_3;
		vx_3 = t74 * (vx_3 * (t69 - 1.0) * (t69 * t69 + 2.0 * t69 + t72 * t72 + 1.0));
		vy_3 = t74 * (-vy_3 * (t69 + 1.0) * (t69 - t75 - 1.0) * (t69 + t75 - 1.0));
		tmp76_2 = tmp76_2 * tmp76_2;
		eax_3 = (t70 & 65280) | t71;
	}
	float t12 = vx_3 * vx_3 + vy_3 * vy_3;
	int t13 = int(uint(eax_3 << 16) >> 16);
	int t14 = ((t13 & 255) - 1) & 255;
	bool t15 = !t5 && (!(t12 >= 10000000000.0) && !((t14 ^ 128) - 128 >= 0 && t14 != 0));
	int t16 = (t13 & 65280) | t14;
	int t17 = int(uint((t16 & -65281) | ((((int(uint(t16) >> 8) & 255) - 1) & 255) << 8)) >> 8) & 255;
	bool t18 = (t15 && !((t17 ^ 128) - 128 >= 0 && t17 != 0) ? 0 : t5 ? 1 : 2) == 0;
	float t19 = tmp76_2 * tmp76_2;
	float t20 = 2.0 * vy_3;
	float t21 = (t12 - t20 + 1.0) * (t12 + t20 + 1.0);
	float t22 = 2.0 / (t21 * t21);
	float t23 = t22 * (vx_3 * (t12 - 1.0) * (t12 * t12 + 2.0 * t12 + t20 * t20 + 1.0));
	float t24 = 2.0 * vx_3;
	float t25 = t22 * (-vy_3 * (t12 + 1.0) * (t12 - t24 - 1.0) * (t12 + t24 - 1.0));
	float t26 = t23 * t23 + t25 * t25;
	float t27 = sqrt(t26);
	float t28 = (t27 - t25) / t23;
	float t29 = t28 * t28;
	float t30 = 1.0 / (t29 + 1.0);
	float t31 = 2.0 / (t26 + 1.0);
	float t32 = t31 * t27;
	x = t18 ? t19 * ((t28 + t28) * t30) * t32 + it.J1 : 10000000000.0;
	y = t18 ? t19 * (t30 * (1.0 - t29)) * t32 + it.J2 : 10000000000.0;
	z = t18 ? (t31 - 1.0) * t19 + it.J3 : 10000000000.0;
}
