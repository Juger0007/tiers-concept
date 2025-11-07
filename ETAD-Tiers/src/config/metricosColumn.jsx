const metricosColumns = {
    "ESTATUSANDON": [
        { data: 'andonProblema.problema' },
        { data: 'accion' },
        { data: 'andonResponsable.responsable' },
        {
            data: 'fechaRegistro',
            render: function (data) { return new Date(data).toLocaleString('es-ES'); }
        }
    ],
    "GENERALES": [
        { 'data': 'causaProblema'           , 'className': 'align-middle' },
        { 'data': 'issueDetails'            , 'className': 'align-middle' },
        { 'data': 'accionTemporal'          , 'className': 'align-middle' },
        { 'data': 'responsable'             , 'className': 'align-middle' },
        { 'data': 'fechaCompromiso'         , 'className': 'align-middle', 'render': renderDate },
        { 'data': 'comentariosAdicionales'  , 'className': 'align-middle' },
        { 'data': 'impactoPareto'           , 'className': 'align-middle' },
        { 'data': 'estado'                  , 'className': 'align-middle' }
    ],
    "PRIORIDADES": [
        { 'data': 'fechaPublicacion'        , 'className': 'align-middle', 'render': renderDate },
        { 'data': 'nombrePublicante'        , 'className': 'align-middle' },
        { 'data': 'issueDetails'            , 'className': 'align-middle' },
        { 'data': 'causaProblema'           , 'className': 'align-middle' },
        { 'data': 'accionTemporal'          , 'className': 'align-middle' },
        { 'data': 'responsable'             , 'className': 'align-middle' },
        { 'data': 'fechaCompromiso'         , 'className': 'align-middle', 'render': renderDate },
        { 'data': 'tierRaiz'                , 'className': 'align-middle' },
        { 'data': 'estado'                  , 'className': 'align-middle' },
        { 'data': 'vsm'                     , 'className': 'align-middle' }
    ],
    "ORDENES VENCIDAS": [
        { 'data': 'id'                      , 'className': 'align-middle' },
        { 'data': 'ordenes'                 , 'className': 'align-middle' },
        { 'data': 'orderType'               , 'className': 'align-middle' },
        { 'data': 'material'                , 'className': 'align-middle' },
        { 'data': 'vsm'                     , 'className': 'align-middle' },
        { 'data': 'cell'                    , 'className': 'align-middle' },
        { 'data': 'mrp'                     , 'className': 'align-middle' },
        { 'data': 'leadTime'                , 'className': 'align-middle' },
        { 'data': 'releaseDate'             , 'className': 'align-middle', 'render': renderDate },
        { 'data': 'runDate'                 , 'className': 'align-middle', 'render': renderDate },
        { 'data': 'bFinishDate'             , 'className': 'align-middle', 'render': renderDate },
        { 'data': 'openDays'                , 'className': 'align-middle' },
        { 'data': 'wipAge'                  , 'className': 'align-middle' },
        { 'data': 'lastLaborOn'             , 'className': 'align-middle', 'render': renderDate },
        { 'data': 'stdCost'                 , 'className': 'align-middle' },
        { 'data': 'stdHrs'                  , 'className': 'align-middle' },
        { 'data': 'action'                  , 'className': 'align-middle' },
        { 'data': 'responsible'             , 'className': 'align-middle' },
        { 'data': 'ecd'                     , 'className': 'align-middle' },
        { 'data': 'startDate'               , 'className': 'align-middle', 'render': renderDate },
        { 'data': 'laborON'                 , 'className': 'align-middle' },
        { 'data': 'incompleteMaterial'      , 'className': 'align-middle' }
    ],
    "ORDENES VENCIDAS R&O": [
        { 'data': 'id'                      , 'className': 'align-middle' },
        { 'data': 'orderNum'                , 'className': 'align-middle' },
        { 'data': 'material'                , 'className': 'align-middle' },
        { 'data': 'materialDesc'            , 'className': 'align-middle' },
        { 'data': 'workCenter'              , 'className': 'align-middle' },
        { 'data': 'cell'                    , 'className': 'align-middle' },
        { 'data': 'gate'                    , 'className': 'align-middle' },
        { 'data': 'customer'                , 'className': 'align-middle' },
        { 'data': 'reason'                  , 'className': 'align-middle' },
        { 'data': 'tat'                     , 'className': 'align-middle' },
        { 'data': 'stdCost'                 , 'className': 'align-middle' },
        { 'data': 'action'                  , 'className': 'align-middle' },
        { 'data': 'finance'                 , 'className': 'align-middle' },
        { 'data': 'owner'                   , 'className': 'align-middle' },
        { 'data': 'dueDate'                 , 'className': 'align-middle', 'render': renderDate },
        { 'data': 'status'                  , 'className': 'align-middle' }
    ],
    "ADHERENCIA AL PLAN": [
        { 'data': 'orderNum'                , 'className': 'align-middle' },
        { 'data': 'finishDate'              , 'className': 'align-middle', 'render': renderDate },
        { 'data': 'material'                , 'className': 'align-middle' },
        { 'data': 'actual'                  , 'className': 'align-middle' },
        { 'data': 'plan'                    , 'className': 'align-middle' },
        { 'data': 'cause'                   , 'className': 'align-middle' },
        { 'data': 'action'                  , 'className': 'align-middle' },
        { 'data': 'comment'                 , 'className': 'align-middle' },
        { 'data': 'dueDate'                 , 'className': 'align-middle', 'render': renderDate },
        { 'data': 'cell'                    , 'className': 'align-middle' },
    ],
    "ADHERENCIA AL PLAN R&O": [
        { 'data': 'orderNum'                , 'className': 'align-middle' },
        { 'data': 'finishDate'              , 'className': 'align-middle', 'render': renderDate },
        { 'data': 'material'                , 'className': 'align-middle' },
        { 'data': 'cause'                   , 'className': 'align-middle' },
        { 'data': 'accion'                  , 'className': 'align-middle' },
        { 'data': 'workCenter'              , 'className': 'align-middle' },
        { 'data': 'cell'                    , 'className': 'align-middle' },
    ],
    "ARRANQUE DE PLAN DE PRODUCCION": [
        { 'data': 'ordenes'                 , 'className': 'align-middle' },
        { 'data': 'material'                , 'className': 'align-middle' },
        { 'data': 'issue'                   , 'className': 'align-middle' },
        { 'data': 'action'                  , 'className': 'align-middle' },
        { 'data': 'resposible'              , 'className': 'align-middle' },
        { 'data': 'ecd'                     , 'className': 'align-middle' },
        { 'data': 'releaseDate'             , 'className': 'align-middle', 'render': renderDate },
        { 'data': 'cell'                    , 'className': 'align-middle' },
        { 'data': 'vsm'                     , 'className': 'align-middle' },
    ],
    "DPAS": [
        { 'data': 'fechaCompromiso'         , 'className': 'align-middle', 'render': renderDate },
        { 'data': 'sto'                     , 'className': 'align-middle' },
        { 'data': 'pn'                      , 'className': 'align-middle' },
        { 'data': 'clasificacionDPAS'       , 'className': 'align-middle' },
        { 'data': 'order'                   , 'className': 'align-middle' },

    ],
    "PRB": [
        { 'data': 'material'                , 'className': 'align-middle' },
        { 'data': 'area'                    , 'className': 'align-middle' },
        { 'data': 'cell'                    , 'className': 'align-middle' },
        { 'data': 'mrp'                     , 'className': 'align-middle' },
        { 'data': 'quantity'                , 'className': 'align-middle' },
        {
            'data': 'stdCost', 'className': 'align-middle',
            "render": function (data, type, row) {
                return data != null ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(data) : '';
            }
        },
        { 'data': 'wipAge'                  , 'className': 'align-middle' },
        { 'data': 'action'                  , 'className': 'align-middle' },
        { 'data': 'responsible'             , 'className': 'align-middle' },
        { 'data': 'dueDate'                 , 'className': 'align-middle', 'render': renderDate },
        { 'data': 'startDate'               , 'className': 'align-middle', 'render': renderDate },
    ],
    "CARS": [
        { 'data': 'carID'                   , 'className': 'align-middle' },
        { 'data': 'carStatus'               , 'className': 'align-middle' },
        { 'data': 'carType'                 , 'className': 'align-middle' },
        { 'data': 'dueDate'                 , 'className': 'align-middle' },
        { 'data': 'dueStatus'               , 'className': 'align-middle' },
        { 'data': 'owner'                   , 'className': 'align-middle' },
        { 'data': 'action'                  , 'className': 'align-middle' },
        { 'data': 'actResponsible'          , 'className': 'align-middle' },
        { 'data': 'celda'                   , 'className': 'align-middle' },
    ],
    "DIAS SIN INCIDENTES": [
        { 'data': 'fechaIncidente'          , 'className': 'align-middle',  'render': renderDate },
        { 'data': 'causaRaiz'               , 'className': 'align-middle' },
        { 'data': 'clasificacion'           , 'className': 'align-middle' },
        { 'data': 'accionCorrectiva'        , 'className': 'align-middle' },
        { 'data': 'ingeniero'               , 'className': 'align-middle' },
        { 'data': 'Status'                  , 'className': 'align-middle' },
        { 'data': 'RPS'                     , 'className': 'align-middle' },
    ]
};

function renderDate(data) {
    let date = new Date(data);
    return date.toLocaleDateString('en-US', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

export default metricosColumns;
