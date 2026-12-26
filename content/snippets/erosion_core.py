import numpy as np


def erode(sed, water, speed, dh, P):
    # carrying capacity from slope and flow
    cap = np.maximum(-dh, P.min_slope) * speed * water * P.capacity
    up = dh > 0
    depositing = (sed > cap) | up
    dep = np.where(up, np.minimum(dh, sed), (sed - cap) * P.deposit_rate)
    ero = np.minimum((cap - sed) * P.erode_rate, np.maximum(-dh, 0))
    dep = np.where(depositing, dep, 0.0)
    ero = np.where(depositing, 0.0, ero)
    sed = sed + ero - dep
    return sed, ero.sum()
