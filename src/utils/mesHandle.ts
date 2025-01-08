import { MesMap } from "../contant/options"

export const getValidUserId = () => {
  const storedUserId = localStorage.getItem('userId');
  return storedUserId && storedUserId.trim() ? storedUserId : null;
}

export const mesHandle = (type: number, data?: any) => {
  const userId = getValidUserId();
  return JSON.stringify({roomId: localStorage.getItem('roomId'), fromId: userId, type, data})
}

export const lastMesHandle = (data) => {
  if (data) {
    if (data.data != "pong") {
        const mes = JSON.parse(data.data)
        if (mes.data?.type === 201) {
          const userId = getValidUserId();
          if (!userId || mes.data.fromId?.toString() !== userId) {
            return JSON.parse(mes.data.data)
          } 
        }
    }
  }
}

export const barrageHandle = (data) => {
  if (data) {
    if (data.data != "pong" && data.data !== undefined) {
        const mes = JSON.parse(data.data)
        if (mes.data?.type === 0) {
          const userId = getValidUserId();
          if (!userId || mes.data.fromId?.toString() !== userId) {
            return mes.data.data
          } 
        }
    }
  }
}

export const pageSvgHandle = (data) => {
  if (data) {
    if (data.data != "pong" && data.data !== undefined) {
      const mes = JSON.parse(data.data)
      if (mes.data?.type === 202) {
        const userId = getValidUserId();
        if (!userId || mes.data.fromId?.toString() !== userId) {
          return JSON.parse(mes.data.data)
        } 
      }
    }

  }
}

export const unDoHandle = (data) => {
  if (data) {
    if (data.data != "pong" && data.data !== undefined) {
      const mes = JSON.parse(data.data)
      if (mes.data?.type === MesMap.unDo || mes.data?.type === MesMap.reDo) {
        const userId = getValidUserId();
        if (!userId || mes.data.fromId?.toString() !== userId) {
          return mes.data.type
        } 
      } else if (mes.data?.type === MesMap.pushOp) {
        const userId = getValidUserId();
        if (!userId || mes.data.fromId?.toString() !== userId) {
          return JSON.parse(mes.data.data)
        }
      }
    }
  }
}

export const clearHandle = (data) => {
  if (data) {
    if (data.data != "pong" && data.data !== undefined) {
        const mes = JSON.parse(data.data)
        if (mes.data?.type === 206) {
          const userId = getValidUserId();
          if (!userId || mes.data.fromId?.toString() !== userId) {
            return mes.data.type
          } 
        }
    }
  }
}

export const lockHandle = (data) => {
  if (data) {
    if (data.data != "pong" && data.data !== undefined) {
        const mes = JSON.parse(data.data)
        if (mes.data?.type === 207) {
          const userId = getValidUserId();
          if (!userId || mes.data.fromId?.toString() !== userId) {
            return mes.data.type
          } 
        }
    }
  }
}
