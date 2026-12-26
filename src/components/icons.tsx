export const WhatsAppIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M12.040 2C6.580 2 2.130 6.450 2.130 11.910c0 1.750.460 3.450 1.320 4.950L2.050 22l5.250-1.380a9.900 9.900 0 0 0 4.740 1.210c5.460 0 9.910-4.450 9.910-9.910A9.850 9.850 0 0 0 12.040 2Zm0 18.150c-1.480 0-2.930-.400-4.200-1.150l-.300-.180-3.120.820.830-3.040-.200-.310a8.210 8.210 0 0 1-1.260-4.380c0-4.540 3.700-8.240 8.250-8.240a8.240 8.240 0 0 1 0 16.480Zm4.520-6.160c-.250-.120-1.470-.720-1.690-.810-.230-.080-.390-.120-.560.120-.170.250-.640.810-.780.970-.140.170-.290.190-.540.060-.250-.120-1.050-.390-1.990-1.230-.740-.660-1.230-1.470-1.380-1.720-.140-.250-.010-.380.110-.500.110-.110.250-.290.370-.430.120-.150.160-.250.250-.410.080-.170.040-.310-.020-.430-.060-.130-.560-1.340-.760-1.840-.200-.480-.410-.420-.560-.430h-.480c-.170 0-.430.060-.660.310-.220.250-.860.850-.860 2.070 0 1.220.890 2.400 1.010 2.560.120.170 1.750 2.670 4.230 3.740.590.260 1.050.410 1.410.520.590.190 1.130.160 1.560.100.480-.070 1.470-.600 1.670-1.180.210-.580.210-1.070.140-1.180-.060-.100-.220-.160-.470-.290Z" />
  </svg>
);
export const Arrow = ({ back, className = "h-5 w-5" }: { back?: boolean; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" style={back ? { transform: "scaleX(-1)" } : undefined} aria-hidden><path d="M4 12h16m-6-6 6 6-6 6" /></svg>
);
export const Close = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="m5 5 14 14M19 5 5 19" /></svg>
);
const line = { viewBox: "0 0 24 24", className: "h-5 w-5", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
export const PhoneIcon = () => <svg {...line}><path d="M6.500 3.500h2.700l1.600 4.300-2.200 1.700a13 13 0 0 0 5.900 5.900l1.700-2.200 4.300 1.600v2.700a2 2 0 0 1-2.200 2A16.500 16.500 0 0 1 4.500 5.700a2 2 0 0 1 2-2.200Z" /></svg>;
export const MailIcon = () => <svg {...line}><rect x="3" y="5" width="18" height="14" rx="2.500" /><path d="m4 7.500 8 6 8-6" /></svg>;
export const InstagramIcon = () => <svg {...line}><rect x="3.500" y="3.500" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".6" fill="currentColor" /></svg>;
