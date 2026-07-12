#include <stdio.h>
#include <math.h>
#include <string.h>
#include <stdbool.h>

//telemetry altitude reading
float altitude_sensor_reading(){
    float altitude;
    scanf("%f",&altitude);
    return altitude;
    }
char* get_telemetry_cmdEcho(){
    static char cmd[20]="";
    scanf("%s",cmd);
    return cmd;
}
void state_transition(){
    char *state="",*cmd_echo;
    float alt_prev=0,alt_current=0,peak_altitude=0;
    float vel_y;
    //1hz telemetry loop
    while(true){
    cmd_echo=get_telemetry_cmdEcho();
    alt_current=altitude_sensor_reading();
    peak_altitude=(peak_altitude<alt_current)?alt_current:peak_altitude;
    //vel=distance/time,distance in 1s = alt_current-alr_prev
    vel_y=alt_current-alt_prev;
    if (strcmp(cmd_echo,"CAL")==0){
        state="LAUNCH_PAD";
        alt_prev=0;
        alt_current=0;
        peak_altitude=0;
    }
    else if (alt_current>alt_prev && strcmp(state,"LAUNCH_PAD")==0){
        state="ASCENT";
    }
    else if(vel_y<=0 && strcmp(state,"ASCENT")==0){
        state="APOGEE";
       
    }
    else if(alt_current<alt_prev && strcmp(state,"APOGEE")==0){
        state="DESCENT";
    }
    else if(alt_current<=(0.8*peak_altitude) && strcmp(state,"DESCENT")==0){
            state="PROBE_RELEASE";
        }
    else if(alt_current<=2.5 && alt_current>=1.5 && strcmp(state,"PROBE_RELEASE")==0){
            state="PAYLOAD_RELEASE";
        }
    else if(vel_y==0 && strcmp(state,"PAYLOAD_RELEASE")==0){
        state="LANDED";
        break;
    }
    alt_prev=alt_current;
    printf("%s",state);
}

}
int main(){
state_transition();
    return 0;
}
    
