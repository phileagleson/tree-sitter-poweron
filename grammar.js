module.exports = grammar({
  name: "poweron",

  externals: ($) => [$.comment, $.string_literal, $.col, $.datasize],

  extras: ($) => [$.comment, /[\s\p{Zs}\ufeff\u2060\u200b]/],

  supertypes: ($) => [
    $.expression,
    $.primary_expression,
    $.statement,
    $.define_statement,
  ],

  conflicts: ($) => [
    [$.define_statement, $.expression],
    [$.source_file, $.define_statement, $.expression],
    [$._poweron_functions, $.unique_functions],
    [$.data_type, $.datefn],
    [$.data_type, $.floatfn],
    [$.data_type, $.moneyfn],
    [$.data_type, $.numberfn],
    [$.data_type, $.ratefn],
    [$.identifier, $.array_identifier],
    [$.source_file, $.statement],
    [$.variable_declaration, $.primary_expression],
    [$.keyword, $.data_type, $.datefn],
    [$.keyword, $.data_type, $.floatfn],
    [$.keyword, $.data_type, $.moneyfn],
    [$.keyword, $.data_type, $.numberfn],
    [$.keyword, $.data_type, $.ratefn],
    [$.special_keywords, $.identifier],
    [$.special_keywords, $.record_type],
    [
      $.any_with_expression,
      $.any_expression,
      $.not_any_with_expression,
      $.not_any_expression,
    ],
  ],

  precedences: ($) => [
    [
      "unary_void",
      "special",
      "member",
      "keyword",
      "unary_arithmetic",
      "binary_times",
      "binary_plus",
      "binary_relation",
      "binary_equality",
      "logical_not",
      "logical_and",
      "logical_or",
      "assign",
    ],
    ["define", $.define_statement],
    ["assign", $.primary_expression],
  ],

  rules: {
    source_file: ($) =>
      choice(
        prec.dynamic(1, repeat1($.define_statement)),
        repeat1($.statement),
        seq(
          repeat($.special_keywords),
          optional($.target_division),
          optional(repeat($._optional_divisions)),
          optional(choice($.print_division, $.letter_division)),
          optional($.total_division),
          repeat(choice($.procedure_definition, $.include_statement)),
        ),
      ),

    word: ($) => $._identifier,

    at_keywords: ($) => seq("@", $._identifier),

    tran_code: ($) =>
      token(
        choice(
          /[AaCcDdNnPpWw][AaBbCcDdEeFfGgHhIiKkNnOoPpRrSsVvXx0-9]?/,
          caseInsensitive("gl"),
          caseInsensitive("ks"),
          caseInsensitive("xf"),
        ),
      ),

    target_keyword: ($) => caseInsensitive("target"),
    define_keyword: ($) => caseInsensitive("define"),
    setup_keyword: ($) => caseInsensitive("setup"),
    select_keyword: ($) => caseInsensitive("select"),
    sort_keyword: ($) => caseInsensitive("sort"),
    letter_keyword: ($) => caseInsensitive("letter title"),
    print_keyword: ($) => caseInsensitive("print title"),
    _certificate_keyword: ($) => token(caseInsensitive("certificate")),
    _atmdialog_keyword: ($) => token(caseInsensitive("atmdialog")),
    _audio_keyword: ($) => token(caseInsensitive("audio")),

    _cardcreationwizard_keyword: ($) =>
      token(caseInsensitive("cardcreationwizard")),

    _checkdisbursedwizard_keyword: ($) =>
      token(caseInsensitive("checkdisbursedwizard")),

    _collection_keyword: ($) => token(caseInsensitive("collection")),

    _excpitem_keyword: ($) => token(caseInsensitive("excpitem")),
    total_keyword: ($) => caseInsensitive("total"),
    source_code: ($) =>
      choice(
        "A",
        "B",
        "C",
        "D",
        "E",
        "F",
        "G",
        "H",
        "I",
        "K",
        "N",
        "O",
        "P",
        "R",
        "S",
        "V",
        "X",
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
      ),

    _print_keywords: ($) =>
      choice(
        caseInsensitive("reportcategory"),
        caseInsensitive("datafile"),
        caseInsensitive("across"),
        caseInsensitive("ebcdic"),
        caseInsensitive("recordsize"),
        caseInsensitive("blocksize"),
        caseInsensitive("labels"),
        caseInsensitive("width"),
        caseInsensitive("formlength"),
      ),

    with_keyword: ($) => caseInsensitive("with"),

    conditional_title_expression: ($) =>
      prec.right(
        seq(
          caseInsensitive("if"),
          field("condition", $.expression),
          $.then,
          field("consequence", $.expression),
          $.else,
          field(
            "alternative",
            choice($.conditional_title_expression, $.expression),
          ),
        ),
      ),

    keyword: ($) =>
      prec(
        -1,
        choice(
          $.at_keywords,
          $.with_keyword,
          caseInsensitive("abs"),
          caseInsensitive("accountchange"),
          caseInsensitive("across"),
          caseInsensitive("acs"),
          caseInsensitive("afterlast"),
          caseInsensitive("all"),
          caseInsensitive("and"),
          caseInsensitive("any"),
          caseInsensitive("anyservice"),
          caseInsensitive("anywarning"),
          caseInsensitive("application"),
          caseInsensitive("ascii"),
          caseInsensitive("beforefirst"),
          caseInsensitive("bell"),
          caseInsensitive("blink"),
          caseInsensitive("bright"),
          caseInsensitive("by"),
          caseInsensitive("call"),
          caseInsensitive("capitalize"),
          caseInsensitive("character"),
          caseInsensitive("characterread"),
          caseInsensitive("charactersearch"),
          caseInsensitive("chrvalue"),
          caseInsensitive("clearservice"),
          caseInsensitive("clearwarning"),
          caseInsensitive("coderead"),
          caseInsensitive("col"),
          caseInsensitive("copyapp"),
          caseInsensitive("create"),
          caseInsensitive("createfinancefromcredrep"),
          caseInsensitive("ctrlchr"),
          caseInsensitive("customforms"),
          caseInsensitive("customformswindows"),
          caseInsensitive("datasize"),
          caseInsensitive("date"),
          caseInsensitive("dateoffset"),
          caseInsensitive("dateread"),
          caseInsensitive("datevalue"),
          caseInsensitive("day"),
          caseInsensitive("dayofweek"),
          caseInsensitive("delete"),
          caseInsensitive("demand"),
          caseInsensitive("dialogclose"),
          caseInsensitive("dialogdisplay"),
          caseInsensitive("dialogendgroupbox"),
          caseInsensitive("dialogintrotext"),
          caseInsensitive("dialogpromptchar"),
          caseInsensitive("dialogpromptcode"),
          caseInsensitive("dialogpromptcomboend"),
          caseInsensitive("dialogpromptcombooption"),
          caseInsensitive("dialogpromptcombostart"),
          caseInsensitive("dialogpromptdate"),
          caseInsensitive("dialogpromptlistend"),
          caseInsensitive("dialogpromptlistoption"),
          caseInsensitive("dialogpromptliststart"),
          caseInsensitive("dialogpromptmoney"),
          caseInsensitive("dialogpromptnumber"),
          caseInsensitive("dialogpromptpassowrd"),
          caseInsensitive("dialogpromptrate"),
          caseInsensitive("dialogpromptyesno"),
          caseInsensitive("dialogstart"),
          caseInsensitive("dialogstartgroupbox"),
          caseInsensitive("dialogstartgrouping"),
          caseInsensitive("dialogtextlistend"),
          caseInsensitive("dialogtextlistoption"),
          caseInsensitive("dialogtextliststart"),
          caseInsensitive("dim"),
          caseInsensitive("divprojectcalc"),
          caseInsensitive("divprojectinit"),
          caseInsensitive("do"),
          caseInsensitive("each"),
          caseInsensitive("else"),
          caseInsensitive("emailline"),
          caseInsensitive("emailsend"),
          caseInsensitive("emailstart"),
          caseInsensitive("end"),
          caseInsensitive("entercharacter"),
          caseInsensitive("entercode"),
          caseInsensitive("enterdate"),
          caseInsensitive("enterline"),
          caseInsensitive("entermoney"),
          caseInsensitive("enternumber"),
          caseInsensitive("enterrate"),
          caseInsensitive("enteryesno"),
          caseInsensitive("every"),
          caseInsensitive("excpitem"),
          caseInsensitive("execute"),
          caseInsensitive("exp"),
          caseInsensitive("filearchiveadd"),
          caseInsensitive("filearchiveextract"),
          caseInsensitive("fileclose"),
          caseInsensitive("filecreate"),
          caseInsensitive("filedecrypt"),
          caseInsensitive("filedelete"),
          caseInsensitive("fileencrypt"),
          caseInsensitive("filegetpos"),
          caseInsensitive("filelistclose"),
          caseInsensitive("filelistopen"),
          caseInsensitive("filelistread"),
          caseInsensitive("fileopen"),
          caseInsensitive("fileread"),
          caseInsensitive("filereadline"),
          caseInsensitive("filesetpos"),
          caseInsensitive("filewrite"),
          caseInsensitive("filewriteline"),
          caseInsensitive("float"),
          caseInsensitive("floatvalue"),
          caseInsensitive("floor"),
          caseInsensitive("fmperform"),
          caseInsensitive("for"),
          caseInsensitive("format"),
          caseInsensitive("from"),
          caseInsensitive("ftpclose"),
          caseInsensitive("ftpcmd"),
          caseInsensitive("ftpget"),
          caseInsensitive("ftplogin"),
          caseInsensitive("ftpopen"),
          caseInsensitive("ftpput"),
          caseInsensitive("fullyear"),
          caseInsensitive("getdatachar"),
          caseInsensitive("getdatacharacter"),
          caseInsensitive("getdatadate"),
          caseInsensitive("getdatamoney"),
          caseInsensitive("getdatanumber"),
          caseInsensitive("getdatarate"),
          caseInsensitive("getfielddatamax"),
          caseInsensitive("getfielddatatype"),
          caseInsensitive("getfieldhelpfile"),
          caseInsensitive("getfieldmnemonic"),
          caseInsensitive("getfieldname"),
          caseInsensitive("getfieldnumber"),
          caseInsensitive("header"),
          caseInsensitive("headers"),
          caseInsensitive("homebanking"),
          caseInsensitive("hour"),
          caseInsensitive("hpboxdraw"),
          caseInsensitive("hpesc"),
          caseInsensitive("hpfont"),
          caseInsensitive("hplinedraw"),
          caseInsensitive("hplinesperinch"),
          caseInsensitive("hpreset"),
          caseInsensitive("hpsetup"),
          caseInsensitive("hpunderline"),
          caseInsensitive("hpxpos"),
          caseInsensitive("hpypos"),
          caseInsensitive("htmlviewdisplay"),
          caseInsensitive("htmlviewline"),
          caseInsensitive("htmlviewopen"),
          caseInsensitive("if"),
          caseInsensitive("initcreditreport"),
          caseInsensitive("initsubroutine"),
          caseInsensitive("insert"),
          caseInsensitive("int"),
          caseInsensitive("into"),
          caseInsensitive("left"),
          caseInsensitive("length"),
          caseInsensitive("liveinstcheck"),
          caseInsensitive("loanprojectinit"),
          caseInsensitive("loc"),
          caseInsensitive("log"),
          caseInsensitive("lowercase"),
          caseInsensitive("mcw"),
          caseInsensitive("mcwinteractive"),
          caseInsensitive("md5hash"),
          caseInsensitive("minute"),
          caseInsensitive("mod"),
          caseInsensitive("money"),
          caseInsensitive("moneyread"),
          caseInsensitive("month"),
          caseInsensitive("newline"),
          caseInsensitive("none"),
          caseInsensitive("number"),
          caseInsensitive("numberread"),
          caseInsensitive("or"),
          caseInsensitive("outputclose"),
          caseInsensitive("outputopen"),
          caseInsensitive("outputswitch"),
          caseInsensitive("passwordhash"),
          caseInsensitive("popupmessage"),
          caseInsensitive("print title"),
          caseInsensitive("print"),
          caseInsensitive("priority"),
          caseInsensitive("pullcreditreport"),
          caseInsensitive("pwr"),
          caseInsensitive("queue"),
          caseInsensitive("queuecreditreport"),
          caseInsensitive("rate"),
          caseInsensitive("rateread"),
          caseInsensitive("remove"),
          caseInsensitive("repeatchr"),
          caseInsensitive("revise"),
          caseInsensitive("right"),
          caseInsensitive("screenxypos"),
          caseInsensitive("segment"),
          caseInsensitive("select"),
          caseInsensitive("set"),
          caseInsensitive("setwarning"),
          caseInsensitive("sort"),
          caseInsensitive("stateless"),
          caseInsensitive("stopblink"),
          caseInsensitive("subroutine"),
          caseInsensitive("suppressnewline"),
          caseInsensitive("symconnect"),
          caseInsensitive("sysactualdate"),
          caseInsensitive("sysactualtime"),
          caseInsensitive("sysconsolenum"),
          caseInsensitive("syssymdirectory"),
          caseInsensitive("systemdate"),
          caseInsensitive("sysusername"),
          caseInsensitive("sysusernumber"),
          caseInsensitive("syswindowslevel"),
          caseInsensitive("terminate"),
          caseInsensitive("then"),
          caseInsensitive("title"),
          caseInsensitive("to"),
          caseInsensitive("total"),
          caseInsensitive("trailers"),
          caseInsensitive("tranperform"),
          caseInsensitive("until"),
          caseInsensitive("uppercase"),
          caseInsensitive("validatefieldset"),
          caseInsensitive("validation"),
          caseInsensitive("value"),
          caseInsensitive("while"),
          caseInsensitive("whilelimit"),
          caseInsensitive("width"),
          caseInsensitive("winddeconnect"),
          caseInsensitive("winddeexecute"),
          caseInsensitive("winddepokedata"),
          caseInsensitive("windows"),
          caseInsensitive("windows"),
          caseInsensitive("windowsprint"),
          caseInsensitive("windowssend"),
          caseInsensitive("winmessagefield"),
          caseInsensitive("winmessagestart"),
          caseInsensitive("wrap"),
          caseInsensitive("year"),
          caseInsensitive("yesnoprompt"),
          caseInsensitive("yesnoread"),
        ),
      ),

    _optional_divisions: ($) =>
      choice(
        $.define_division,
        $.setup_division,
        $.select_division,
        $.sort_division,
      ),

    target_division: ($) =>
      prec.left(
        seq(
          $.target_keyword,
          "=",
          $.record_type,
          optional($.record_type),
          optional($.record_type),
        ),
      ),

    define_division: ($) =>
      seq($.define_keyword, repeat($.define_statement), $.end_block),

    start_block: ($) => caseInsensitive("do"),
    end_block: ($) => caseInsensitive("end"),

    define_statement: ($) =>
      prec.left("define", choice($.include_statement, $.variable_declaration)),

    setup_division: ($) =>
      seq($.setup_keyword, repeat($.statement), $.end_block),

    select_division: ($) =>
      seq($.select_keyword, repeat($.statement), $.end_block),

    sort_division: ($) => seq($.sort_keyword, repeat($.statement), $.end_block),

    letter_division: ($) =>
      seq(
        $.letter_keyword,
        "=",
        $.expression,
        /\n/,
        repeat1($.expression),
        $.end_block,
      ),

    print_division: ($) =>
      prec.right(
        seq(
          $.print_keyword,
          "=",
          choice($.conditional_title_expression, $.expression),
          repeat($.printkeywords),
          /\n/,
          optional(choice($.header_block, $.header)),
          repeat($.statement),
          $.end_block,
        ),
      ),

    total_division: ($) =>
      seq($.total_keyword, /\n/, repeat($.statement), $.end_block),

    printkeywords: ($) =>
      choice(
        $.reportcategory,
        $.datafile,
        $.across,
        $.recordsize,
        $.blocksize,
        $.labels,
        $.width,
        $.formlength,
        $.ascii,
        $.ebcdic,
      ),

    ascii: ($) => caseInsensitive("ascii"),
    ebcdic: ($) => caseInsensitive("ebcdic"),

    reportcategory: ($) =>
      seq(caseInsensitive("reportcategory"), /[=]/, $.expression),

    datafile: ($) => caseInsensitive("datafile"),

    across: ($) =>
      seq(caseInsensitive("across"), optional(seq(/[=]/, $.expression))),

    recordsize: ($) =>
      seq(caseInsensitive("recordsize"), optional(seq(/[=]/, $.expression))),

    blocksize: ($) =>
      seq(caseInsensitive("blocksize"), optional(seq(/[=]/, $.expression))),

    labels: ($) => caseInsensitive("labels"),

    width: ($) =>
      seq(caseInsensitive("width"), optional(seq(/[=]/, $.expression))),

    formlength: ($) =>
      seq(caseInsensitive("formlength"), optional(seq(/[=]/, $.expression))),

    not_keyword: ($) => caseInsensitive("not"),

    record_type: ($) =>
      choice(
        $._atmdialog_keyword,
        $._audio_keyword,
        $._cardcreationwizard_keyword,
        $._checkdisbursedwizard_keyword,
        $._collection_keyword,
        $._excpitem_keyword,
        token(
          choice(
            caseInsensitive("access"),
            caseInsensitive("account"),
            caseInsensitive("achaddenda"),
            caseInsensitive("achaddinfo"),
            caseInsensitive("achedit"),
            caseInsensitive("achitem"),
            caseInsensitive("activity"),
            caseInsensitive("agreement transaction"),
            caseInsensitive("agreement"),
            caseInsensitive("batchachorig"),
            caseInsensitive("bill"),
            caseInsensitive("card access"),
            caseInsensitive("card name"),
            caseInsensitive("card note"),
            caseInsensitive("card"),
            caseInsensitive("cashlettor"),
            caseInsensitive("cashorder"),
            caseInsensitive("cdmdialog"),
            caseInsensitive("check"),
            caseInsensitive("checkorder"),
            caseInsensitive("collateral collhold"),
            caseInsensitive("collateral document"),
            caseInsensitive("collateral"),
            caseInsensitive("comment"),
            caseInsensitive("corptransfer"),
            caseInsensitive("cpworkcard note"),
            caseInsensitive("cpworkcard tracking"),
            caseInsensitive("cpworkcard"),
            caseInsensitive("credrep item"),
            caseInsensitive("credrep"),
            caseInsensitive("ctr"),
            caseInsensitive("ctraccount"),
            caseInsensitive("ctrbranch"),
            caseInsensitive("ctrforeign"),
            caseInsensitive("ctrperson ctrtraninfo"),
            caseInsensitive("ctrperson"),
            caseInsensitive("dealer"),
            caseInsensitive("eft addendainfo"),
            caseInsensitive("eft name"),
            caseInsensitive("eft transfer"),
            caseInsensitive("eft"),
            caseInsensitive("escrow"),
            caseInsensitive("escrowanalysis"),
            caseInsensitive("excpaddenda"),
            caseInsensitive("excpaddinfo"),
            caseInsensitive("externalaccount"),
            caseInsensitive("externalloan name"),
            caseInsensitive("externalloan note"),
            caseInsensitive("externalloan tracking"),
            caseInsensitive("externalloan transfer"),
            caseInsensitive("externalloan"),
            caseInsensitive("finance"),
            caseInsensitive("fmhistory"),
            caseInsensitive("glaccount"),
            caseInsensitive("glhistory"),
            caseInsensitive("glsubaccount"),
            caseInsensitive("gltran"),
            caseInsensitive("hold"),
            caseInsensitive("household"),
            caseInsensitive("inventory"),
            caseInsensitive("invoice"),
            caseInsensitive("ira"),
            caseInsensitive("irs distribution"),
            caseInsensitive("irs name"),
            caseInsensitive("irs"),
            caseInsensitive("loan bankruptcy prepetitionbal"),
            caseInsensitive("loan bankruptcy"),
            caseInsensitive("loan checkorder"),
            caseInsensitive("loan escrow"),
            caseInsensitive("loan escrowanalysis"),
            caseInsensitive("loan hold"),
            caseInsensitive("loan lnsegment"),
            caseInsensitive("loan name"),
            caseInsensitive("loan note"),
            caseInsensitive("loan pledge name"),
            caseInsensitive("loan pledge"),
            caseInsensitive("loan ratechange"),
            caseInsensitive("loan schedule"),
            caseInsensitive("loan tracking"),
            caseInsensitive("loan transaction"),
            caseInsensitive("loan transfer"),
            caseInsensitive("loan"),
            caseInsensitive("loanapp escrow"),
            caseInsensitive("loanapp escrowanalysis"),
            caseInsensitive("loanapp finance"),
            caseInsensitive("loanapp lnsegment"),
            caseInsensitive("loanapp note"),
            caseInsensitive("loanapp person"),
            caseInsensitive("loanapp pledge"),
            caseInsensitive("loanapp schedule"),
            caseInsensitive("loanapp tracking"),
            caseInsensitive("loanapp"),
            caseInsensitive("lookup"),
            caseInsensitive("mbraddress"),
            caseInsensitive("memberrec"),
            caseInsensitive("name"),
            caseInsensitive("nonacctname"),
            caseInsensitive("note"),
            caseInsensitive("ofacdetails"),
            caseInsensitive("participant transaction"),
            caseInsensitive("participant"),
            caseInsensitive("participation"),
            caseInsensitive("participationloan"),
            caseInsensitive("payee"),
            caseInsensitive("payroll"),
            caseInsensitive("person"),
            caseInsensitive("pledge"),
            caseInsensitive("pool"),
            caseInsensitive("poolloan"),
            caseInsensitive("portfolio hold"),
            caseInsensitive("portfolio note"),
            caseInsensitive("portfolio tracking"),
            caseInsensitive("portfolio"),
            caseInsensitive("preference access"),
            caseInsensitive("preference"),
            caseInsensitive("receiveditem"),
            caseInsensitive("remittance"),
            caseInsensitive("reservedplan loan"),
            caseInsensitive("reservedplan transaction"),
            caseInsensitive("reservedplan"),
            caseInsensitive("savings"),
            caseInsensitive("share analysis"),
            caseInsensitive("share analysisgroup"),
            caseInsensitive("share analysisplan"),
            caseInsensitive("share checkorder"),
            caseInsensitive("share hold"),
            caseInsensitive("share name"),
            caseInsensitive("share note"),
            caseInsensitive("share tracking"),
            caseInsensitive("share transaction"),
            caseInsensitive("share transfer"),
            caseInsensitive("share"),
            caseInsensitive("site cashordertype"),
            caseInsensitive("site"),
            caseInsensitive("tracking"),
            caseInsensitive("transaction"),
            caseInsensitive("transfer"),
            caseInsensitive("user"),
            caseInsensitive("vendor"),
            caseInsensitive("westernunion"),
            caseInsensitive("wire beneficiaryadv"),
            caseInsensitive("wire beneficiaryfiadv"),
            caseInsensitive("wire beneficiaryfiinfo"),
            caseInsensitive("wire beneficiaryinfo"),
            caseInsensitive("wire drawdowndebitacctadv"),
            caseInsensitive("wire fitofiinfo"),
            caseInsensitive("wire intermedfiadv"),
            caseInsensitive("wire intermedfiinfo"),
            caseInsensitive("wire receiverfiinfo"),
            caseInsensitive("wire servicemessage"),
            caseInsensitive("wire uscauditinfo"),
            caseInsensitive("wire"),
            caseInsensitive("worklistedit worklistfield"),
            caseInsensitive("worklistedit"),
          ),
        ),
      ),

    data_type: ($) =>
      prec.right(
        seq(
          choice(
            caseInsensitive("character"),
            caseInsensitive("code"),
            caseInsensitive("date"),
            caseInsensitive("float"),
            caseInsensitive("money"),
            caseInsensitive("number"),
            caseInsensitive("rate"),
          ),
          optional(seq("(", field("size", $.number), ")")),
        ),
      ),

    array_type: ($) =>
      seq(
        caseInsensitive("array"),
        "(",
        field("size", $.number),
        optional(repeat(seq(",", field("size", $.number)))),
        ")",
      ),

    /* string_literal: $ => (seq(
      '"',
      token.immediate(repeat(prec(1, /[^"\[\]]+/))),
      '"'
  )), */

    _identifier: ($) => {
      const alpha =
        /[^\x00-\x1F\s\p{Zs}0-9:;`"'@=#.),|^&<=>+\-*/\\%?!~()\[\]{}\uFEFF\u2060\u200B]|\\u[0-9a-fA-F]{4}|\\u\{[0-9a-fA-F]+\}/;
      const alphanumeric =
        /[^\x00-\x1F\s\p{Zs}:;`"'@=#.,|^&<=>+\-*/\\%?!~()\[\]{}\uFEFF\u2060\u200B]|\\u[0-9a-fA-F]{4}|\\u\{[0-9a-fA-F]+\}/;
      return token(seq(alpha, repeat(alphanumeric)));
    },

    identifier: ($) =>
      choice($._identifier, $._certificate_keyword, $.array_identifier),

    array_identifier: ($) =>
      prec.dynamic(
        1,
        seq(
          field(
            "name",
            alias(choice($._identifier, $._certificate_keyword), $.identifier),
          ),
          field("index", $.subIndex),
        ),
      ),

    subIndex: ($) =>
      seq("(", $.expression, repeat(seq(",", $.expression)), ")"),

    number: ($) => {
      const hex_literal = seq(choice("0x", "0X"), /[\da-fA-F](_?[\da-fA-F])*/);

      const decimal_digits = /\d(_?\d)*/;
      const signed_integer = seq(optional(choice("-")), decimal_digits);
      const exponent_part = seq(choice("e", "E"), signed_integer);

      const binary_literal = seq(choice("0b", "0B"), /[0-1](_?[0-1])*/);

      const octal_literal = seq(choice("0o", "0O"), /[0-7](_?[0-7])*/);

      const bigint_literal = seq(
        choice(hex_literal, binary_literal, octal_literal, decimal_digits),
        "n",
      );

      const decimal_integer_literal = choice(
        "0",
        seq(
          optional("0"),
          /[1-9]/,
          optional(seq(optional("_"), decimal_digits)),
        ),
      );

      const decimal_literal = seq(
        optional("-"),
        choice(
          seq(
            decimal_integer_literal,
            ".",
            optional(decimal_digits),
            optional(exponent_part),
          ),
          seq(".", decimal_digits, optional(exponent_part)),
          seq(decimal_integer_literal, exponent_part),
          decimal_digits,
        ),
      );

      return token(
        choice(
          hex_literal,
          decimal_literal,
          signed_integer,
          binary_literal,
          octal_literal,
          bigint_literal,
        ),
      );
    },

    /* money: $ => {
      return token(seq(
          /[+-]?/,
          '$',
          /[0-9]{3},[0-9]{3},[0-9]{3}\.[0-9]{2}/
      ))
  }, */

    money: ($) => {
      return token(seq(/[+-]?/, "$", /(([0-9]\d{0,2}(,\d{3})*))(\.\d{2})/));
    },

    date: ($) =>
      token(
        choice(
          "'--/--/----'",
          "'--/--/--'",
          "'-/-/-'",
          seq("'", /[0-9]{2}/, "/", /[0-9]{2}/, "/", /(?:\d{4}|\d{2})/, "'"),
        ),
      ),

    rate: ($) =>
      token(
        seq(
          /(?:\d{3}|\d{2}|\d{1})/,
          optional("."),
          optional(/(?:\d{3}|\d{2}|\d{1})/),
          "%",
        ),
      ),

    variable_declaration: ($) =>
      prec.dynamic(
        1,
        seq(
          $._lhs_expression,
          "=",
          choice(
            seq($.data_type, optional($.array_type)),
            $.string_literal,
            $.poweron_function,
            $.number,
            $.identifier,
            $.date,
            $.money,
            $.rate,
            $.at_keywords,
            $.database_field,
          ),
        ),
      ),

    include_statement: ($) =>
      seq("#", caseInsensitive("include"), field("poweron", $.string_literal)),

    database_field: ($) => seq(repeat1($.record_type), /[:]{1}/, $._field_name),

    _field_name: ($) =>
      prec.left(
        seq(
          alias($.identifier, $.field_name),
          repeat(
            choice(
              seq(":", field("index", $.number)),
              seq(":", seq("(", $.expression, ")")),
            ),
          ),
        ),
      ),

    special_keywords: ($) =>
      choice(
        caseInsensitive("accountchange"),
        caseInsensitive("acs"),
        caseInsensitive("application"),
        $._atmdialog_keyword,
        $._audio_keyword,
        $._cardcreationwizard_keyword,
        $._certificate_keyword,
        $._checkdisbursedwizard_keyword,
        $._collection_keyword,
        caseInsensitive("customforms"),
        caseInsensitive("customformswindows"),
        caseInsensitive("demand"),
        $._excpitem_keyword,
        caseInsensitive("homebanking"),
        caseInsensitive("mcw"),
        caseInsensitive("mcwinteractive"),
        caseInsensitive("stateless"),
        caseInsensitive("subroutine"),
        caseInsensitive("symconnect"),
        caseInsensitive("validation"),
        caseInsensitive("windows"),
        token(
          seq(caseInsensitive("windows"), /[ \t]+/, caseInsensitive("print")),
        ),
        caseInsensitive("windowsprint"),
      ),

    _poweron_functions: ($) =>
      prec(
        -1,
        choice(
          $.abs,
          $.anyservice,
          $.anywarning,
          $.capitalize,
          $.characterread,
          $.charactersearch,
          $.chrvalue,
          $.coderead,
          $.copyapp,
          $.createfinancefromcredrep,
          $.ctrlchr,
          $.datefn,
          $.dateoffset,
          $.dateread,
          $.datevalue,
          $.day,
          $.dayofweek,
          $.dialogintrotext,
          $.dialogpromptchar,
          $.dialogpromptcode,
          $.dialogpromptcombooption,
          $.dialogpromptcombostart,
          $.dialogpromptdate,
          $.dialogpromptlistoption,
          $.dialogpromptliststart,
          $.dialogpromptmoney,
          $.dialogpromptnumber,
          $.dialogpromptpassword,
          $.dialogpromptrate,
          $.dialogpromptyesno,
          $.dialogstart,
          $.dialogstartgroupbox,
          $.dialogtextlistoption,
          $.dialogtextliststart,
          $.divprojectinit,
          $.emailline,
          $.emailsend,
          $.emailstart,
          $.entercharacter,
          $.entercode,
          $.enterdate,
          $.enterline,
          $.entermoney,
          $.enternumber,
          $.enterrate,
          $.enteryesno,
          $.execute,
          $.exp,
          $.filearchiveadd,
          $.filearchiveextract,
          $.fileclose,
          $.filecreate,
          $.filedecrypt,
          $.filedelete,
          $.fileencrypt,
          $.filegetpos,
          $.filelistclose,
          $.filelistopen,
          $.filelistread,
          $.fileopen,
          $.fileread,
          $.filereadline,
          $.filesetpos,
          $.filewrite,
          $.filewriteline,
          $.floatfn,
          $.floatvalue,
          $.floor,
          $.format,
          $.ftpclose,
          $.ftpcmd,
          $.ftpget,
          $.ftplogin,
          $.ftpopen,
          $.ftpput,
          $.fullyear,
          $.getdatachar,
          $.getdatacharacter,
          $.getdatadate,
          $.getdatamoney,
          $.getdatanumber,
          $.getdatarate,
          $.getfielddatamax,
          $.getfielddatatype,
          $.getfieldhelpfile,
          $.getfieldmnemonic,
          $.getfieldname,
          $.getfieldnumber,
          $.hour,
          $.hpboxdraw,
          $.hpfont,
          $.hplinedraw,
          $.hplinesperinch,
          $.hpsetup,
          $.hpunderline,
          $.hpxpos,
          $.hpypos,
          $.htmlviewline,
          $.htmlviewopen,
          $.initcreditreport,
          $.initsubroutine,
          $.int,
          $.length,
          $.loanprojectinit,
          $.log,
          $.lowercase,
          $.md5hash,
          $.minute,
          $.mod,
          $.moneyfn,
          $.moneyread,
          $.month,
          $.numberfn,
          $.numberread,
          $.outputswitch,
          $.outputopen,
          $.outputclose,
          $.passwordhash,
          $.popupmessage,
          $.pwr,
          $.queuecreditreport,
          $.ratefn,
          $.rateread,
          $.repeatchr,
          $.screenxypos,
          $.segment,
          $.stopblink,
          $.suppressnewline,
          $.sysusername,
          $.uppercase,
          $.value,
          $.winddeconnect,
          $.winddeexecute,
          $.winddepokedata,
          $.windowssend,
          $.winmessagefield,
          $.winmessagestart,
          $.year,
          $.yesnoprompt,
          $.yesnoread,
        ),
      ),

    poweron_function: ($) =>
      prec.right(
        seq($._poweron_functions, "(", optional($.argument_list), ")"),
      ),

    argument_list: ($) =>
      seq(
        field("param", $.expression),
        repeat(seq(",", field("param", $.expression))),
      ),

    abs: ($) => caseInsensitive("abs"),
    anyservice: ($) => caseInsensitive("anyservice"),
    anywarning: ($) => caseInsensitive("anywarning"),
    capitalize: ($) => caseInsensitive("capitalize"),
    characterread: ($) => caseInsensitive("characterread"),
    charactersearch: ($) => caseInsensitive("charactersearch"),
    chrvalue: ($) => caseInsensitive("chrvalue"),
    coderead: ($) => caseInsensitive("coderead"),
    copyapp: ($) => caseInsensitive("copyapp"),
    createfinancefromcredrep: ($) =>
      caseInsensitive("createfinancefromcredrep"),
    ctrlchr: ($) => caseInsensitive("ctrlchr"),
    datefn: ($) => caseInsensitive("date"),
    dateoffset: ($) => caseInsensitive("dateoffset"),
    dateread: ($) => caseInsensitive("dateread"),
    datevalue: ($) => caseInsensitive("datevalue"),
    day: ($) => caseInsensitive("day"),
    dayofweek: ($) => caseInsensitive("dayofweek"),
    dialogintrotext: ($) => caseInsensitive("dialogintrotext"),
    dialogpromptchar: ($) => caseInsensitive("dialogpromptchar"),
    dialogpromptcode: ($) => caseInsensitive("dialogpromptcode"),
    dialogpromptcombooption: ($) => caseInsensitive("dialogpromptcombooption"),
    dialogpromptcombostart: ($) => caseInsensitive("dialogpromptcombostart"),
    dialogpromptdate: ($) => caseInsensitive("dialogpromptdate"),
    dialogpromptlistoption: ($) => caseInsensitive("dialogpromptlistoption"),
    dialogpromptliststart: ($) => caseInsensitive("dialogpromptliststart"),
    dialogpromptmoney: ($) => caseInsensitive("dialogpromptmoney"),
    dialogpromptnumber: ($) => caseInsensitive("dialogpromptnumber"),
    dialogpromptpassword: ($) => caseInsensitive("dialogpromptpassword"),
    dialogpromptrate: ($) => caseInsensitive("dialogpromptrate"),
    dialogpromptyesno: ($) => caseInsensitive("dialogpromptyesno"),
    dialogstart: ($) => caseInsensitive("dialogstart"),
    dialogstartgroupbox: ($) => caseInsensitive("dialogstartgroupbox"),
    dialogtextlistoption: ($) => caseInsensitive("dialogtextlistoption"),
    dialogtextliststart: ($) => caseInsensitive("dialogtextliststart"),
    dim: ($) => caseInsensitive("dim"),
    divprojectinit: ($) => caseInsensitive("divprojectinit"),
    emailline: ($) => caseInsensitive("emailline"),
    emailsend: ($) => caseInsensitive("emailsend"),
    emailstart: ($) => caseInsensitive("emailstart"),
    entercharacter: ($) => caseInsensitive("entercharacter"),
    entercode: ($) => caseInsensitive("entercode"),
    enterdate: ($) => caseInsensitive("enterdate"),
    enterline: ($) => caseInsensitive("enterline"),
    entermoney: ($) => caseInsensitive("entermoney"),
    enternumber: ($) => caseInsensitive("enternumber"),
    enterrate: ($) => caseInsensitive("enterrate"),
    enteryesno: ($) => caseInsensitive("enteryesno"),
    execute: ($) => caseInsensitive("execute"),
    exp: ($) => caseInsensitive("exp"),
    filearchiveadd: ($) => caseInsensitive("filearchiveadd"),
    filearchiveextract: ($) => caseInsensitive("filearchiveextract"),
    fileclose: ($) => caseInsensitive("fileclose"),
    filecreate: ($) => caseInsensitive("filecreate"),
    filedecrypt: ($) => caseInsensitive("filedecrypt"),
    filedelete: ($) => caseInsensitive("filedelete"),
    fileencrypt: ($) => caseInsensitive("fileencrypt"),
    filegetpos: ($) => caseInsensitive("filegetpos"),
    filelistclose: ($) => caseInsensitive("filelistclose"),
    filelistopen: ($) => caseInsensitive("filelistopen"),
    filelistread: ($) => caseInsensitive("filelistread"),
    fileopen: ($) => caseInsensitive("fileopen"),
    fileread: ($) => caseInsensitive("fileread"),
    filereadline: ($) => caseInsensitive("filereadline"),
    filesetpos: ($) => caseInsensitive("filesetpos"),
    filewrite: ($) => caseInsensitive("filewrite"),
    filewriteline: ($) => caseInsensitive("filewriteline"),
    floatfn: ($) => caseInsensitive("float"),
    floatvalue: ($) => caseInsensitive("floatvalue"),
    floor: ($) => caseInsensitive("floor"),
    format: ($) => caseInsensitive("format"),
    format: ($) => caseInsensitive("format"),
    ftpclose: ($) => caseInsensitive("ftpclose"),
    ftpcmd: ($) => caseInsensitive("ftpcmd"),
    ftpget: ($) => caseInsensitive("ftpget"),
    ftplogin: ($) => caseInsensitive("ftplogin"),
    ftpopen: ($) => caseInsensitive("ftpopen"),
    ftpput: ($) => caseInsensitive("ftpput"),
    fullyear: ($) => caseInsensitive("fullyear"),
    getdatachar: ($) => caseInsensitive("getdatachar"),
    getdatacharacter: ($) => caseInsensitive("getdatacharacter"),
    getdatadate: ($) => caseInsensitive("getdatadate"),
    getdatamoney: ($) => caseInsensitive("getdatamoney"),
    getdatanumber: ($) => caseInsensitive("getdatanumber"),
    getdatarate: ($) => caseInsensitive("getdatarate"),
    getfielddatamax: ($) => caseInsensitive("getfielddatamax"),
    getfielddatatype: ($) => caseInsensitive("getfielddatatype"),
    getfieldhelpfile: ($) => caseInsensitive("getfieldhelpfile"),
    getfieldmnemonic: ($) => caseInsensitive("getfieldmnemonic"),
    getfieldname: ($) => caseInsensitive("getfieldname"),
    getfieldnumber: ($) => caseInsensitive("getfieldnumber"),
    hour: ($) => caseInsensitive("hour"),
    hpboxdraw: ($) => caseInsensitive("hpboxdraw"),
    hpfont: ($) => caseInsensitive("hpfont"),
    hplinedraw: ($) => caseInsensitive("hplinedraw"),
    hplinesperinch: ($) => caseInsensitive("hplinesperinch"),
    hpreset: ($) => caseInsensitive("hpreset"),
    hpsetup: ($) => caseInsensitive("hpsetup"),
    hpunderline: ($) => caseInsensitive("hpunderline"),
    hpxpos: ($) => caseInsensitive("hpxpos"),
    hpypos: ($) => caseInsensitive("hpypos"),
    htmlviewline: ($) => caseInsensitive("htmlviewline"),
    htmlviewopen: ($) => caseInsensitive("htmlviewopen"),
    initcreditreport: ($) => caseInsensitive("initcreditreport"),
    initsubroutine: ($) => caseInsensitive("initsubroutine"),
    int: ($) => caseInsensitive("int"),
    length: ($) => caseInsensitive("length"),
    liveinstcheck: ($) => caseInsensitive("liveinstcheck"),
    sysconsolenum: ($) => caseInsensitive("sysconsolenum"),
    syssymdirectory: ($) => caseInsensitive("syssymdirectory"),
    loanprojectinit: ($) => caseInsensitive("loanprojectinit"),
    log: ($) => caseInsensitive("log"),
    lowercase: ($) => caseInsensitive("lowercase"),
    md5hash: ($) => caseInsensitive("md5hash"),
    minute: ($) => caseInsensitive("minute"),
    mod: ($) => caseInsensitive("mod"),
    moneyfn: ($) => caseInsensitive("money"),
    moneyread: ($) => caseInsensitive("moneyread"),
    month: ($) => caseInsensitive("month"),
    numberfn: ($) => caseInsensitive("number"),
    numberread: ($) => caseInsensitive("numberread"),
    outputclose: ($) => caseInsensitive("outputclose"),
    outputopen: ($) => caseInsensitive("outputopen"),
    outputswitch: ($) => caseInsensitive("outputswitch"),
    overdrawavailablecalc: ($) => caseInsensitive("overdrawavailablecalc"),
    overdrawavailableinit: ($) => caseInsensitive("overdrawavailableinit"),
    passwordhash: ($) => caseInsensitive("passwordhash"),
    popupmessage: ($) => caseInsensitive("popupmessage"),
    pwr: ($) => caseInsensitive("pwr"),
    queuecreditreport: ($) => caseInsensitive("queuecreditreport"),
    ratefn: ($) => caseInsensitive("rate"),
    rateread: ($) => caseInsensitive("rateread"),
    repeatchr: ($) => caseInsensitive("repeatchr"),
    screenxypos: ($) => caseInsensitive("screenxypos"),
    segment: ($) => caseInsensitive("segment"),
    sysactualdate: ($) => caseInsensitive("sysactualdate"),
    sysactualtime: ($) => caseInsensitive("sysactualtime"),
    syswindowslevel: ($) => caseInsensitive("syswindowslevel"),
    systemdate: ($) => caseInsensitive("systemdate"),
    sysusername: ($) => caseInsensitive("sysusername"),
    sysusername: ($) => caseInsensitive("sysusername"),
    uppercase: ($) => caseInsensitive("uppercase"),
    value: ($) => caseInsensitive("value"),
    winddeconnect: ($) => caseInsensitive("winddeconnect"),
    winddeexecute: ($) => caseInsensitive("winddeexecute"),
    winddepokedata: ($) => caseInsensitive("winddepokedata"),
    windowssend: ($) => caseInsensitive("windowssend"),
    winmessagefield: ($) => caseInsensitive("winmessagefield"),
    winmessagestart: ($) => caseInsensitive("winmessagestart"),
    year: ($) => caseInsensitive("year"),
    yesnoprompt: ($) => caseInsensitive("yesnoprompt"),
    yesnoread: ($) => caseInsensitive("yesnoread"),

    unique_functions: ($) =>
      prec.left(
        -1,
        choice(
          $.col,
          $.datasize,
          $.dialogclose,
          $.dialogdisplay,
          $.dialogpromptcomboend,
          $.dim,
          $.fmperform,
          $.header,
          $.header_block,
          $.hpesc,
          $.hpreset,
          $.htmlviewdisplay,
          $.htmlviewopen,
          $.insertqueue,
          $.left,
          $.liveinstcheck,
          $.newline,
          $.overdrawavailablecalc,
          $.overdrawavailableinit,
          $.pullcreditreport,
          $.print,
          $.every,
          $.removequeue,
          $.right,
          $.stopblink,
          $.suppressnewline,
          $.systemdate,
          $.sysactualdate,
          $.sysactualtime,
          $.syswindowslevel,
          $.sysusernumber,
          $.sysconsolenum,
          $.syssymdirectory,
          $.terminate,
          $.totalfn,
          $.trailers,
          $.tranperform,
          $.whilelimit,
          $.width,
        ),
      ),

    hpesc: ($) => prec.left(seq(caseInsensitive("hpesc"), $.expression)),

    width: ($) => prec.left(seq(caseInsensitive("width"), "=", $.expression)),

    whilelimit: ($) =>
      prec.left(seq(caseInsensitive("whilelimit"), "=", $.expression)),

    validatefieldset: ($) =>
      seq(
        caseInsensitive("validatefieldset"),
        "(",
        $.expression,
        ",",
        $.expression,
        ",",
        $.expression,
        ")",
      ),

    tranperform: ($) =>
      seq(
        caseInsensitive("tranperform"),
        $.tran_code,
        "(",
        $.expression,
        ",",
        $.expression,
        ",",
        $.expression,
        ",",
        $.expression,
        optional(seq(",", $.expression)),
        optional(seq(",", $.expression)),
        ")",
        $.start_block,
        repeat($.setexp),
        $.end_block,
      ),

    trailers: ($) =>
      seq(caseInsensitive("trailers"), repeat($.expression), $.end_block),

    totalfn: ($) => prec.left(seq(caseInsensitive("total"), "=", $.expression)),

    sysusernumber: ($) => caseInsensitive("sysusernumber"),
    suppressnewline: ($) => caseInsensitive("suppressnewline"),
    newline: ($) => caseInsensitive("newline"),
    right: ($) => caseInsensitive("right"),
    left: ($) => caseInsensitive("left"),
    stopblink: ($) => caseInsensitive("stopblink"),
    outputopen: ($) => caseInsensitive("outputopen"),
    outputclose: ($) => caseInsensitive("outputclose"),
    terminate: ($) => prec(1, caseInsensitive("terminate")),
    htmlviewdisplay: ($) => prec(1, caseInsensitive("htmlviewdisplay")),

    removequeue: ($) =>
      prec.left(
        seq(
          caseInsensitive("remove"),
          optional(caseInsensitive("from")),
          caseInsensitive("queue"),
        ),
      ),

    pullcreditreport: ($) => caseInsensitive("pullcreditreport"),

    print: ($) => prec.left(seq(caseInsensitive("print"), $.expression)),

    every: ($) => prec.left(seq(caseInsensitive("every"), $.expression)),

    insertqueue: ($) =>
      prec.left(
        seq(
          caseInsensitive("insert"),
          optional(caseInsensitive("into")),
          caseInsensitive("queue"),
          $.expression,
          caseInsensitive("priority"),
          $.expression,
        ),
      ),

    header_block: ($) =>
      prec(
        100,
        seq(caseInsensitive("headers"), repeat($.statement), $.end_block),
      ),

    header: ($) => prec.left(seq(caseInsensitive("header"), "=", $.expression)),

    forrecordwith: ($) =>
      seq(
        caseInsensitive("for"),
        $.record_type,
        $.with_keyword,
        $.expression,
        $.expression,
        $.start_block,
        repeat($.statement),
        $.end_block,
      ),

    forrecord: ($) =>
      seq(
        caseInsensitive("for"),
        $.record_type,
        $.expression,
        $.start_block,
        repeat($.statement),
        $.end_block,
      ),

    until_expression: ($) => seq(caseInsensitive("until"), $.expression),

    foreachdoend: ($) =>
      prec.right(
        seq(
          caseInsensitive("for"),
          caseInsensitive("each"),
          repeat1($.record_type),
          optional(seq($.with_keyword, $.expression)),
          $.start_block,
          repeat($.statement),
          $.end_block,
          optional($.until_expression),
        ),
      ),

    fmperform: ($) =>
      prec.right(
        10,
        seq(
          caseInsensitive("fmperform"),
          $.fmtype,
          optional(caseInsensitive("targetfile")),
          $.recordPath,
          $.fmperformoptions,
          $.start_block,
          repeat(
            choice(
              $.setexp,
              $.include_statement,
              $.removequeue,
              $.setwarn,
              $.clearwarn,
              $.clearservice,
              $.insertqueue,
            ),
          ),
          $.end_block,
        ),
      ),

    fmperformoptions: ($) =>
      seq(
        "(",
        $.expression,
        ",",
        $.expression,
        ",",
        optional(seq($.expression, ",")),
        optional(seq($.expression, ",")),
        $.expression,
        ")",
      ),

    expression_list: ($) => seq($.expression, repeat(seq(",", $.expression))),

    loc: ($) => caseInsensitive("loc"),

    recordPath: ($) =>
      repeat1(
        seq(
          choice($.record_type, $.loc),
          optional(
            choice(
              $.identifier,
              $.string_literal,
              $.number,
              $.keyword,
              $.poweron_function,
            ),
          ),
        ),
      ),

    fmtype: ($) =>
      choice(
        caseInsensitive("create"),
        caseInsensitive("revise"),
        caseInsensitive("delete"),
      ),

    setwarn: ($) =>
      seq(caseInsensitive("setwarning"), $.expression, $.expression),

    clearwarn: ($) => seq(caseInsensitive("clearwarning"), $.expression),

    clearservice: ($) => seq(caseInsensitive("clearservice"), $.expression),

    set: ($) => caseInsensitive("set"),

    setexp: ($) => seq($.set, $._field_name, $.to, $.expression),

    dim: ($) =>
      prec.left(
        seq(
          caseInsensitive("dim"),
          "=",
          choice($.number, $.identifier),
          /\s/,
          $.expression,
        ),
      ),

    // keywords or functions? check eDocs
    dialogpromptcomboend: ($) => caseInsensitive("dialogpromptcomboend"),
    dialogclose: ($) => caseInsensitive("dialogclose"),
    dialogendgroupbox: ($) => caseInsensitive("dialogendgroupbox"),
    dialogdisplay: ($) => caseInsensitive("dialogdisplay"),

    expression: ($) =>
      prec(
        10,
        choice(
          $.primary_expression,
          $.unary_expression,
          $.binary_expression,
          $.include_statement,
          $.database_field,
          $.record_type,
          $.any_expression,
          $.any_with_expression,
          $.not_with_expression,
          $.not_expression,
          $.not_any_expression,
          $.not_any_with_expression,
        ),
      ),

    assignment_expression: ($) =>
      prec.left("assign", seq(choice($._lhs_expression), "=", $.expression)),

    _lhs_expression: ($) => prec.left(5, choice($.identifier)),

    parenthesized_expression: ($) => seq("(", $.expression, ")"),

    binary_expression: ($) =>
      prec.right(
        choice(
          ...[
            ["AND", "logical_and"],
            ["and", "logical_and"],
            ["OR", "logical_or"],
            ["or", "logical_or"],
            [token(prec(1, "+")), "binary_plus"],
            [token(prec(1, "-")), "binary_plus"],
            ["*", "binary_times"],
            ["/", "binary_times"],
            ["=", "binary_equality"],
            ["<>", "binary_equality"],
            [">", "binary_relation"],
            [">=", "binary_relation"],
            ["<", "binary_relation"],
            ["<=", "binary_relation"],
          ].map(([operator, precedence]) =>
            prec.left(
              precedence,
              seq(
                field("left", $.expression),
                field("operator", operator),
                field("right", $.expression),
              ),
            ),
          ),
        ),
      ),

    unary_expression: ($) =>
      prec.right(
        "unary_arithmetic",
        seq(field("operator", "-"), field("operand", $.expression)),
      ),

    primary_expression: ($) =>
      prec.left(
        choice(
          $.poweron_function,
          alias($.unique_functions, $.poweron_function),
          $.parenthesized_expression,
          $.keyword,
          $.identifier,
          $.number,
          $.money,
          $.date,
          $.rate,
          $.string_literal,
        ),
      ),

    for_statement: ($) =>
      choice($.for_loop, $.forrecord, $.forrecordwith, $.foreachdoend),

    to: ($) => caseInsensitive("to"),

    for_loop: ($) =>
      seq(
        caseInsensitive("for"),
        $.identifier,
        "=",
        $.expression,
        $.to,
        $.expression,
        optional(seq(caseInsensitive("by"), $.expression)),
        seq($.start_block, repeat($.statement), $.end_block),
      ),

    while_statement: ($) =>
      seq(
        caseInsensitive("while"),
        field("condition", $.expression),
        $.start_block,
        repeat($.statement),
        $.end_block,
      ),

    if_statement: ($) =>
      choice(
        $._if_statement_no_block,
        $._if_statement_block,
        $._if_else_no_block,
        $._if_else_block,
        $._else_if,
      ),

    then: ($) => caseInsensitive("then"),
    else: ($) => caseInsensitive("else"),

    _if_statement_no_block: ($) =>
      seq(caseInsensitive("if"), $.expression, $.then, $.statement),

    _if_statement_block: ($) =>
      seq(
        caseInsensitive("if"),
        $.expression,
        $.then,
        $.start_block,
        repeat($.statement),
        $.end_block,
      ),

    _if_else_block: ($) =>
      prec(
        10,
        seq(
          choice($._if_statement_block, $._if_statement_no_block),

          repeat1(
            prec.right(
              30,
              seq($.else, $.start_block, repeat($.statement), $.end_block),
            ),
          ),
        ),
      ),

    _if_else_no_block: ($) =>
      prec.left(
        seq(
          choice($._if_statement_block, $._if_statement_no_block),

          repeat1(prec.right(30, seq($.else, $.statement))),
        ),
      ),

    _else_if: ($) =>
      prec.left(
        10,
        seq(
          choice($._if_statement_block, $._if_statement_no_block),
          repeat1(prec.left(20, seq($.else, $.statement))),
        ),
      ),

    statement: ($) =>
      choice(
        $.assignment_expression,
        $.expression,
        $.setexp,
        $.for_statement,
        $.if_statement,
        $.procedure_call,
        $.procedure_definition,
        $.while_statement,
        $.validatefieldset,
      ),

    any_with_expression: ($) =>
      prec.left(
        30,
        seq(
          caseInsensitive("any"),
          choice($.poweron_function, $.record_type),
          $.with_keyword,
          $.expression,
        ),
      ),

    any_expression: ($) =>
      prec.left(
        20,
        seq(caseInsensitive("any"), choice($.poweron_function, $.record_type)),
      ),

    not_with_expression: ($) =>
      prec.left(
        30,
        seq(
          $.not_keyword,
          choice($.poweron_function, $.record_type),
          $.with_keyword,
          $.expression,
        ),
      ),

    not_expression: ($) =>
      prec.right(
        "logical_not",
        seq($.not_keyword, field("operand", $.expression)),
      ),

    not_any_with_expression: ($) =>
      prec.left(
        50,
        seq(
          $.not_keyword,
          caseInsensitive("any"),
          choice($.poweron_function, $.record_type),
          $.with_keyword,
          $.expression,
        ),
      ),

    not_any_expression: ($) =>
      prec.left(
        40,
        seq(
          $.not_keyword,
          caseInsensitive("any"),
          choice($.poweron_function, $.record_type),
        ),
      ),

    procedure_definition: ($) =>
      seq(
        caseInsensitive("procedure "),
        $.identifier,
        repeat($.statement),
        $.end_block,
      ),

    procedure_call: ($) =>
      seq(caseInsensitive("call"), field("procedure_name", $.identifier)),
  },
});

function caseInsensitive(keyword) {
  return new RegExp(
    keyword
      .split("")
      .map((letter) => `[${letter}${letter.toUpperCase()}]`)
      .join(""),
  );
}
