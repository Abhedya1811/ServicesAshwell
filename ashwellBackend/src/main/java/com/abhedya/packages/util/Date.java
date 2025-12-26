package com.abhedya.packages.util;

import java.text.SimpleDateFormat;
import java.util.Calendar;

public class Date extends java.util.Date {

    private static final long serialVersionUID = 1L;

    public Date() {
        super(); 
    }

  
    public Date(long time) {
        super(time);
    }


    public String format(String pattern) {
        return new SimpleDateFormat(pattern).format(this);
    }

   
    public Date addDays(int days) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(this);
        cal.add(Calendar.DATE, days);
        return new Date(cal.getTimeInMillis());
    }

   
    public static String today() {
        return new SimpleDateFormat("yyyy-MM-dd").format(new java.util.Date());
    }
}

