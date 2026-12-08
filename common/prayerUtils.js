function isDaylightSavingTime(date) {
    const checkDate = date || new Date();
    const jan = new Date(checkDate.getFullYear(), 0, 1);
    const jul = new Date(checkDate.getFullYear(), 6, 1);
    const stdTimezoneOffset = Math.max(jan.getTimezoneOffset(), jul.getTimezoneOffset());
    const noon = new Date(checkDate.getFullYear(), checkDate.getMonth(), checkDate.getDate(), 12, 0, 0);
    return noon.getTimezoneOffset() < stdTimezoneOffset;
}

function adjustIshaTime(times, ishaFixedHour, ishaFixedMinute) {
    if (ishaFixedHour == null || ishaFixedMinute == null) {
        return times;
    }

    const ishaHour = parseInt(times.isha.split(':')[0]);
    const ishaMinute = parseInt(times.isha.split(':')[1].substring(0, 2));
    if (ishaHour < ishaFixedHour || (ishaHour === ishaFixedHour && ishaMinute < ishaFixedMinute)) {
        times.isha = ishaFixedHour + ":" + (ishaFixedMinute < 10 ? '0' : '') + ishaFixedMinute + " PM";
    }
    return times;
}

function adjustAsrTime(iqaamahTimes, adhanTimes, asrFixedHour, asrFixedMinute) {
    if (asrFixedHour == null || asrFixedMinute == null) {
        return iqaamahTimes;
    }

    const adhanAsr = adhanTimes.asr;
    const adhanHour = parseInt(adhanAsr.split(':')[0]);
    const adhanMinute = parseInt(adhanAsr.split(':')[1].substring(0, 2));
    const adhanHour24 = adhanHour !== 12 ? adhanHour + 12 : 12;

    if (adhanHour24 < asrFixedHour || (adhanHour24 === asrFixedHour && adhanMinute < asrFixedMinute)) {
        const adhanDate = new Date();
        adhanDate.setHours(adhanHour24, adhanMinute, 0);
        adhanDate.setMinutes(adhanDate.getMinutes() + 5);

        const iqamahHour = adhanDate.getHours() % 12 || 12;
        const iqamahMinute = adhanDate.getMinutes();
        iqaamahTimes.asr = iqamahHour + ":" + (iqamahMinute < 10 ? '0' : '') + iqamahMinute + " pm";
    }
    return iqaamahTimes;
}

function adjustDhuhrTime(times, dhuhrFixedHour, dhuhrFixedMinute, date) {
    if (dhuhrFixedHour == null || dhuhrFixedMinute == null) {
        return times;
    }

    if (!isDaylightSavingTime(date)) {
        const displayHour = dhuhrFixedHour > 12 ? dhuhrFixedHour - 12 : (dhuhrFixedHour === 0 ? 12 : dhuhrFixedHour);
        times.dhuhr = displayHour + ":" + (dhuhrFixedMinute < 10 ? '0' : '') + dhuhrFixedMinute + " PM";
    }
    return times;
}

var PrayerUtils = {
    isDaylightSavingTime: isDaylightSavingTime,
    adjustIshaTime: adjustIshaTime,
    adjustAsrTime: adjustAsrTime,
    adjustDhuhrTime: adjustDhuhrTime
};