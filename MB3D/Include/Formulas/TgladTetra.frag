#donotrun
// TgladTetra
// M3Formulas/TgladTetra.m3f from github.com/thargor6/mb3d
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
// Complicated but wonderful formula invented by Tglad.
// The concept is;
// 1) Warp into the Riemann sphere
// 2) Apply a complex number Mobius-like map, that acts like
// a tetrahedral angular warp
// 3) Warp back and multiply angles like in the normal Mandelbulb
//
// From his Fragmentarium script shared at the Forums,
// after expanding the map into an x-y polynome:
//
// void tetra(inout vec3 p, float r) {
//      float angle = p.z/r;
//      angle = atan(sqrt(1-angle*angle),angle );
//      float omega = atan( p.x, p.y );
//      float zMag = tan(angle*0.5);
//      vec2 z;
//      z.x = sin(omega)*zMag;
//      z.y = cos(omega)*zMag;
//      float x=z.x; float y = z.y;
//      float h = sqrt(8.); float k = 1./h;
//      float S = x*x*x - 3.* x*y*y;
//      float T = y*y*y - 3.* y*x*x;
//      float B = (h + k) * T;
//      T = T*T;
//      float A = (S + k) * (h - S) - T;
//      float C = -k / (T + (S + k)* (S + k));
//      z.x = (A* x - B* y)*C;
//      z.y = (A* y + B* x)*C;
//
//      zMag = sqrt(z.x*z.x + z.y*z.y);
//      omega = atan(z.x,z.y);
//      angle = 2.0*atan(zMag);
//
//      p  = (r*r)*vec3( sin(omega)*sin(angle), cos(omega)*sin(angle), cos(angle) );
// }
//
// Implemented by Luca GN 2015

#group TgladTetra
// Log2Power (0 to 7)
uniform int Log2Power_0_to_7; slider[0,0,10]
// Log2MapPower (0 to 7)
uniform int Log2MapPower_0_to_7; slider[0,0,10]
#group default

void mb3d_tgladtetra_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	int t1 = ((Log2Power_0_to_7 & 255) << 8) | 0x006000E0;
	int t2 = Log2MapPower_0_to_7 & 255;
	float vx = x;
	float vy = y;
	float vz = z;
	int eax = (t1 & -65281) | ((int(uint(t1) >> 8) & 7) << 8);
	for (;;) {
		float t37 = vx * vx + vy * vy;
		float t38 = t37 + vz * vz;
		float t39 = (sqrt(t37) - vy) / vx;
		float t40 = t39 * t39;
		float t41 = sqrt(t38);
		float t42 = vz / t41;
		float t43 = 1.0 / (t40 + 1.0) * sqrt((1.0 - t42) / (t42 + 1.0));
		int t44 = (int(uint(eax << 16) >> 16) & 65280) | t2;
		float vx_2 = (t43 + t43) * t39;
		float vy_2 = t43 * (1.0 - t40);
		float tmp76 = t41;
		int eax_2 = (t44 & -256) | (t44 & 7);
		for (;;) {
			float t70 = vx_2 * vx_2;
			float t71 = vy_2 * vy_2;
			float t72 = vx_2 * t70 - 3.0 * t71 * vx_2;
			int t73 = int(uint(eax_2 << 16) >> 16);
			int t74 = ((t73 & 255) - 1) & 255;
			if (t72 >= 10000000000.0 || ((t74 ^ 128) - 128 < 0 || t74 == 0)) break;
			float t75 = t72 + 0.3535533905932738;
			float t76 = vy_2 * t71 - 3.0 * t70 * vy_2;
			float t77 = t76 * t76;
			float t78 = t75 * (2.8284271247461903 - t72) - t77;
			float t79 = 3.181980515339464 * t76;
			float t80 = -0.3535533905932738 / (t75 * t75 + t77);
			float vx_2_next = (t78 * vx_2 - t79 * vy_2) * t80;
			vy_2 = (t78 * vy_2 + t79 * vx_2) * t80;
			tmp76 = tmp76 * tmp76;
			eax_2 = (t73 & 65280) | t74;
			vx_2 = vx_2_next;
		}
		float t45 = vx_2 * vx_2;
		float t46 = vy_2 * vy_2;
		float t47 = vx_2 * t45 - 3.0 * t46 * vx_2;
		int t48 = int(uint(eax_2 << 16) >> 16);
		int t49 = ((t48 & 255) - 1) & 255;
		bool t50 = !(t38 >= 10000000000.0) && (!(t47 >= 10000000000.0) && !((t49 ^ 128) - 128 >= 0 && t49 != 0));
		int t51 = (t48 & 65280) | t49;
		int t52 = (t51 & -65281) | ((((int(uint(t51) >> 8) & 255) - 1) & 255) << 8);
		int t53 = int(uint(t52) >> 8) & 255;
		if (!t50 || ((t53 ^ 128) - 128 < 0 || t53 == 0)) break;
		float t54 = tmp76 * tmp76;
		float t55 = t47 + 0.3535533905932738;
		float t56 = vy_2 * t46 - 3.0 * t45 * vy_2;
		float t57 = t56 * t56;
		float t58 = t55 * (2.8284271247461903 - t47) - t57;
		float t59 = 3.181980515339464 * t56;
		float t60 = -0.3535533905932738 / (t55 * t55 + t57);
		float t61 = (t58 * vx_2 - t59 * vy_2) * t60;
		float t62 = (t58 * vy_2 + t59 * vx_2) * t60;
		float t63 = t61 * t61 + t62 * t62;
		float t64 = sqrt(t63);
		float t65 = (t64 - t62) / t61;
		float t66 = t65 * t65;
		float t67 = 1.0 / (t66 + 1.0);
		float t68 = 2.0 / (t63 + 1.0);
		float t69 = t68 * t64;
		vx = t54 * ((t65 + t65) * t67) * t69;
		vy = t54 * (t67 * (1.0 - t66)) * t69;
		vz = (t68 - 1.0) * t54;
		eax = t52;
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
		float t81 = vx_3 * vx_3;
		float t82 = vy_3 * vy_3;
		float t83 = vx_3 * t81 - 3.0 * t82 * vx_3;
		int t84 = int(uint(eax_3 << 16) >> 16);
		int t85 = ((t84 & 255) - 1) & 255;
		if (t83 >= 10000000000.0 || ((t85 ^ 128) - 128 < 0 || t85 == 0)) break;
		float t86 = t83 + 0.3535533905932738;
		float t87 = vy_3 * t82 - 3.0 * t81 * vy_3;
		float t88 = t87 * t87;
		float t89 = t86 * (2.8284271247461903 - t83) - t88;
		float t90 = 3.181980515339464 * t87;
		float t91 = -0.3535533905932738 / (t86 * t86 + t88);
		float vx_3_next = (t89 * vx_3 - t90 * vy_3) * t91;
		vy_3 = (t89 * vy_3 + t90 * vx_3) * t91;
		tmp76_2 = tmp76_2 * tmp76_2;
		eax_3 = (t84 & 65280) | t85;
		vx_3 = vx_3_next;
	}
	float t12 = vx_3 * vx_3;
	float t13 = vy_3 * vy_3;
	float t14 = vx_3 * t12 - 3.0 * t13 * vx_3;
	int t15 = int(uint(eax_3 << 16) >> 16);
	int t16 = ((t15 & 255) - 1) & 255;
	bool t17 = !t5 && (!(t14 >= 10000000000.0) && !((t16 ^ 128) - 128 >= 0 && t16 != 0));
	int t18 = (t15 & 65280) | t16;
	int t19 = int(uint((t18 & -65281) | ((((int(uint(t18) >> 8) & 255) - 1) & 255) << 8)) >> 8) & 255;
	bool t20 = (t17 && !((t19 ^ 128) - 128 >= 0 && t19 != 0) ? 0 : t5 ? 1 : 2) == 0;
	float t21 = tmp76_2 * tmp76_2;
	float t22 = t14 + 0.3535533905932738;
	float t23 = vy_3 * t13 - 3.0 * t12 * vy_3;
	float t24 = t23 * t23;
	float t25 = t22 * (2.8284271247461903 - t14) - t24;
	float t26 = 3.181980515339464 * t23;
	float t27 = -0.3535533905932738 / (t22 * t22 + t24);
	float t28 = (t25 * vx_3 - t26 * vy_3) * t27;
	float t29 = (t25 * vy_3 + t26 * vx_3) * t27;
	float t30 = t28 * t28 + t29 * t29;
	float t31 = sqrt(t30);
	float t32 = (t31 - t29) / t28;
	float t33 = t32 * t32;
	float t34 = 1.0 / (t33 + 1.0);
	float t35 = 2.0 / (t30 + 1.0);
	float t36 = t35 * t31;
	x = t20 ? t21 * ((t32 + t32) * t34) * t36 + it.J1 : 10000000000.0;
	y = t20 ? t21 * (t34 * (1.0 - t33)) * t36 + it.J2 : 10000000000.0;
	z = t20 ? (t35 - 1.0) * t21 + it.J3 : 10000000000.0;
}
